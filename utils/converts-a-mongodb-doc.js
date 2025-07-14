/**
 * Converts a MongoDB document (with ObjectId and Date fields) to a plain object.
 * @param {Object} doc - The Mongoose/MongoDB document.
 * @returns {Object} A plain JSON-safe object.
 */
export function convertsAMongoDoc(doc) {
   return {
      ...doc,
      _id: doc._id?.toString?.() || doc._id,
      createdAt: doc.createdAt?.toISOString?.() || doc.createdAt,
      updatedAt: doc.updatedAt?.toISOString?.() || doc.updatedAt
   };
}
