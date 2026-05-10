const mongoose = require('mongoose');
const { Schema } = mongoose;

const RepositorySchema = new Schema({
    name: { type: String, required: true },
    description: { type: String },
    content: [
        {
            message: { type: String, required: true },
            createdAt: { type: Date, default: Date.now }
        }
    ], 
    visibility: { 
        type: String, 
        enum: ['public', 'private'], 
        default: 'public' 
    },
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    issues: [{ type: Schema.Types.ObjectId, ref: 'Issue' }],
});
const Repository = mongoose.model('Repository', RepositorySchema);
module.exports = Repository;