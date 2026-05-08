// ==========================================
// FEED AGGREGATION QUERY (MongoDB Pipeline)
// Location in actual code: server/routes/feed.js
// ==========================================

const getPersonalizedFeed = async (userId) => {
  // 1. Get the list of people the user follows
  const following = await Follow.find({ follower: userId }).select('following');
  const followingIds = following.map(f => f.following);
  
  // Always include the user's own posts
  followingIds.push(userId);

  // 2. Perform the aggregation query
  // This satisfies the assignment requirement: "feed is personalised based on who the user follows, sorted by recency"
  const posts = await Post.aggregate([
    { 
      $match: { author: { $in: followingIds } } // Only posts from followed users
    },
    { 
      $sort: { createdAt: -1 } // Sort by Recency (newest first)
    },
    {
      $limit: 20 // Pagination logic
    },
    // Populate the author details for the UI
    {
      $lookup: {
        from: 'users',
        localField: 'author',
        foreignField: '_id',
        as: 'author'
      }
    },
    { $unwind: '$author' }
  ]);

  return posts;
};
