import mongoose from 'mongoose';

const ItemSchema = new mongoose.Schema({
  name: String,
  priority: String,
  image: String, // URL/path to the uploaded image
  itemLink: String
});

const EventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: String,
  description: String,
  items: [ItemSchema]
});

const Event = mongoose.model('Event', EventSchema);

export default Event;
