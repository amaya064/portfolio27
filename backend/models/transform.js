// Makes API responses use `id` instead of MongoDB's `_id`, and hides internal fields.
function applyJsonTransform(schema) {
  schema.set("toJSON", {
    virtuals: true,
    versionKey: false,
    transform(doc, ret) {
      ret.id = ret._id;
      delete ret._id;
      return ret;
    },
  });
}

module.exports = applyJsonTransform;
