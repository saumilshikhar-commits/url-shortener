
import mongoose from "mongoose";

const clickSchema = new mongoose.Schema(
  {
    url: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Url",
      required: true,
    },

    clickedAt: {
      type: Date,
      default: Date.now,
      required: true,
    },
  },
  { timestamps: true }
);



const Click = mongoose.model("Click", clickSchema);

export default Click;

clickSchema.index({ url: 1, clickedAt: -1 });
