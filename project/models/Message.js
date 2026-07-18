import mongoose from "mongoose";

// Each message stores who sent it, what they said,
// which room it belongs to, and when it was sent.
// We store the room so we can filter history by room.
// The timestamp defaults to now automatically.
const messageSchema = new mongoose.Schema({
  sender:    String,
  text:      String,
  room:      String,
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.model("Message", messageSchema);
