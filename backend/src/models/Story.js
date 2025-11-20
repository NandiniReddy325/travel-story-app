import mongoose from 'mongoose';

const storySchema = new mongoose.Schema(
	{
		title: { type: String, required: true, trim: true },
		content: { type: String, required: true },
		imageUrl: { type: String },
		location: { type: String },
		author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
		likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
	},
	{ timestamps: true }
);

export default mongoose.model('Story', storySchema);



