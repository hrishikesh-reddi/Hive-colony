const mongoose = require('mongoose');

// We will connect directly to your local MongoDB server 
// and generate a REAL database called "hive_social_db"
const MONGODB_URI = 'mongodb://127.0.0.1:27017/hive_social_db';

// Simple raw schema definitions just to force the database creation
const userSchema = new mongoose.Schema({
  username: String,
  displayName: String,
  email: String,
  bio: String,
  followersCount: Number,
  createdAt: { type: Date, default: Date.now }
});

const postSchema = new mongoose.Schema({
  authorName: String,
  content: String,
  likesCount: Number,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.models.User || mongoose.model('User', userSchema);
const Post = mongoose.models.Post || mongoose.model('Post', postSchema);

async function initMongoDB() {
  try {
    console.log('Connecting to MongoDB server...');
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB!');

    console.log('Initializing database schemas...');
    
    // Injecting Users
    await User.create([
      {
        username: 'prof_smith',
        displayName: 'Professor Smith',
        email: 'smith@university.edu',
        bio: 'Computer Science Professor',
        followersCount: 154
      },
      {
        username: 'student_alex',
        displayName: 'Alex Developer',
        email: 'alex@student.edu',
        bio: 'Learning MERN stack',
        followersCount: 42
      }
    ]);

    // Injecting Posts
    await Post.create([
      {
        authorName: 'Alex Developer',
        content: 'Just finished my social media assignment!',
        likesCount: 12
      },
      {
        authorName: 'Professor Smith',
        content: 'Please submit your assignments before 11:59 PM tonight.',
        likesCount: 45
      }
    ]);

    console.log('Database initialized successfully.');
    
    // Disconnect so the script finishes cleanly
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    process.exit(1);
  }
}

initMongoDB();
