// src/controllers/search.controller.js
import { esClient, ES_INDEX } from "../config/es.js";

class SearchController {
  async search(req, res, next) {
    try {
      const {
        q = "",
        from = 0,
        size = 20,
        brand,
        category,
        minPrice,
        maxPrice,
      } = req.query;

      const must = [];
      if (q) {
        must.push({
          multi_match: {
            query: q,
            fields: ["name^3", "description"],
            type: "best_fields",
            fuzziness: "AUTO",
          },
        });
      }

      const filter = [];
      if (brand) filter.push({ term: { brand } });
      if (category) filter.push({ term: { category } });
      if (minPrice || maxPrice) {
        const range = {};
        if (minPrice) range.gte = Number(minPrice);
        if (maxPrice) range.lte = Number(maxPrice);
        filter.push({ range: { price: range } });
      }

      const body = {
        query: {
          bool: {
            must,
            filter,
          },
        },
        from: Number(from),
        size: Number(size),
        sort: [{ _score: "desc" }, { createdAt: "desc" }],
      };

      const result = await esClient.search({ index: ES_INDEX, body });
      const hits = result.hits?.hits || [];

      res.json({
        success: true,
        total: result.hits?.total?.value || 0,
        items: hits.map((h) => ({ id: h._id, score: h._score, ...h._source })),
      });
    } catch (err) {
      next(err);
    }
  }

  async indexOne(req, res, next) {
    try {
      const { id } = req.body;
      const doc = req.body;
      if (!id)
        return res
          .status(400)
          .json({ success: false, message: "id is required" });

      await esClient.index({
        index: ES_INDEX,
        id: String(id),
        document: doc,
        refresh: "wait_for",
      });
      res.json({ success: true });
    } catch (err) {
      next(err);
    }
  }

  async bulkIndex(req, res, next) {
    try {
      const { items } = req.body; // items: array of { id, ...fields }
      if (!Array.isArray(items) || items.length === 0) {
        return res
          .status(400)
          .json({ success: false, message: "items must be a non-empty array" });
      }

      const ops = [];
      for (const it of items) {
        if (!it || !it.id) continue;
        ops.push({ index: { _index: ES_INDEX, _id: String(it.id) } });
        ops.push(it);
      }

      const resp = await esClient.bulk({
        refresh: "wait_for",
        operations: ops,
      });
      const errored = resp.items?.filter((it) => it.index?.error) || [];
      res.json({
        success: true,
        items: items.length,
        errors: errored.length,
        errorItems: errored,
      });
    } catch (err) {
      next(err);
    }
  }

  async resetIndex(req, res, next) {
    try {
      // Danger: delete and recreate index (dev-only)
      const exists = await esClient.indices.exists({ index: ES_INDEX });
      if (exists) {
        await esClient.indices.delete({ index: ES_INDEX });
      }
      // re-create with ensureIndex mapping
      // To avoid circular import, inline minimal mapping here
      await esClient.indices.create({
        index: ES_INDEX,
        settings: {
          number_of_shards: 1,
          number_of_replicas: 0,
        },
        mappings: {
          properties: {
            id: { type: "keyword" },
            name: { type: "text", fields: { keyword: { type: "keyword" } } },
            description: { type: "text" },
            brand: { type: "keyword" },
            category: { type: "keyword" },
            price: { type: "float" },
            inStock: { type: "boolean" },
            createdAt: { type: "date" },
            updatedAt: { type: "date" },
          },
        },
      });

      res.json({ success: true, message: `Index ${ES_INDEX} reset` });
    } catch (err) {
      next(err);
    }
  }
}

export default new SearchController();
