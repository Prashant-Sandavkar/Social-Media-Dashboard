import { useState } from 'react';
import { HiOutlineHeart, HiHeart, HiOutlineChatAlt2, HiOutlineShare, HiOutlineDotsHorizontal } from 'react-icons/hi';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const PostCard = ({ post, delay = 0 }) => {
    const { user } = useAuth();
    const [liked, setLiked] = useState(post.likes?.includes(user?._id));
    const [likesCount, setLikesCount] = useState(post.likesCount || 0);
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [comments, setComments] = useState([]);
    const [commentsCount, setCommentsCount] = useState(post.commentsCount || 0);

    const handleLike = async () => {
        try {
            const { data } = await api.post('/likes', { postId: post._id });
            setLiked(data.isLiked);
            setLikesCount(data.likesCount);
        } catch (error) {
            toast.error('Failed to like post');
        }
    };

    const handleComment = async (e) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        try {
            const { data } = await api.post('/comments', {
                postId: post._id,
                text: commentText,
            });
            setComments((prev) => [data, ...prev]);
            setCommentsCount((prev) => prev + 1);
            setCommentText('');
        } catch (error) {
            toast.error('Failed to add comment');
        }
    };

    const loadComments = async () => {
        if (!showComments) {
            try {
                const { data } = await api.get(`/comments/${post._id}`);
                setComments(data);
            } catch {
                // ignore
            }
        }
        setShowComments(!showComments);
    };

    const timeAgo = (dateStr) => {
        const now = new Date();
        const date = new Date(dateStr);
        const seconds = Math.floor((now - date) / 1000);
        if (seconds < 60) return 'just now';
        if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
        if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
        return `${Math.floor(seconds / 86400)}d ago`;
    };

    return (
        <div
            className="bg-white rounded-2xl border border-columbia-blue/50 shadow-sm overflow-hidden animate-slide-up hover:shadow-md transition-all duration-300"
            style={{ animationDelay: `${delay}ms` }}
        >
            {/* Header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-3">
                <div className="flex items-center gap-3">
                    <img
                        src={post.userId?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${post.userId?.username}`}
                        alt={post.userId?.username}
                        className="w-10 h-10 rounded-full border-2 border-columbia-blue"
                    />
                    <div>
                        <p className="font-semibold text-gunmetal text-sm">{post.userId?.username}</p>
                        <p className="text-xs text-cadet-gray">{timeAgo(post.createdAt)}</p>
                    </div>
                </div>
                <button className="p-2 rounded-lg hover:bg-light-cyan transition-colors">
                    <HiOutlineDotsHorizontal className="text-slate-gray" />
                </button>
            </div>

            {/* Caption */}
            {post.caption && (
                <p className="px-6 pb-3 text-sm text-gunmetal leading-relaxed">{post.caption}</p>
            )}

            {/* Media */}
            {post.mediaUrl && (
                <div className="mx-4 mb-3 rounded-xl overflow-hidden">
                    <img
                        src={post.mediaUrl}
                        alt="Post media"
                        className="w-full object-cover max-h-96 hover:scale-[1.02] transition-transform duration-500"
                    />
                </div>
            )}

            {/* Stats */}
            <div className="px-6 py-2 flex items-center justify-between text-xs text-cadet-gray">
                <span>{likesCount} likes</span>
                <span>{commentsCount} comments • {post.impressions || 0} views</span>
            </div>

            {/* Actions */}
            <div className="px-4 py-2 border-t border-columbia-blue/20 flex gap-1">
                <button
                    onClick={handleLike}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium ${liked
                            ? 'text-red-500 bg-red-50 hover:bg-red-100'
                            : 'text-slate-gray hover:bg-light-cyan hover:text-gunmetal'
                        }`}
                >
                    {liked ? (
                        <HiHeart className="text-lg animate-scale-in" />
                    ) : (
                        <HiOutlineHeart className="text-lg" />
                    )}
                    Like
                </button>
                <button
                    onClick={loadComments}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-slate-gray hover:bg-light-cyan hover:text-gunmetal transition-all text-sm font-medium"
                >
                    <HiOutlineChatAlt2 className="text-lg" />
                    Comment
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-slate-gray hover:bg-light-cyan hover:text-gunmetal transition-all text-sm font-medium">
                    <HiOutlineShare className="text-lg" />
                    Share
                </button>
            </div>

            {/* Comments section */}
            {showComments && (
                <div className="border-t border-columbia-blue/20 px-6 py-4 animate-slide-up">
                    <form onSubmit={handleComment} className="flex gap-3 mb-4">
                        <img
                            src={user?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.username}`}
                            alt=""
                            className="w-8 h-8 rounded-full border border-columbia-blue"
                        />
                        <div className="flex-1 flex gap-2">
                            <input
                                type="text"
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                placeholder="Write a comment..."
                                className="flex-1 px-4 py-2 bg-light-cyan/50 border border-columbia-blue/30 rounded-xl text-sm text-gunmetal focus:outline-none focus:ring-1 focus:ring-columbia-blue"
                            />
                            <button
                                type="submit"
                                disabled={!commentText.trim()}
                                className="btn-primary text-sm disabled:opacity-50"
                            >
                                Post
                            </button>
                        </div>
                    </form>

                    <div className="space-y-3 max-h-60 overflow-y-auto">
                        {comments.map((comment) => (
                            <div key={comment._id} className="flex gap-3 animate-fade-in">
                                <img
                                    src={comment.userId?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${comment.userId?.username}`}
                                    alt=""
                                    className="w-7 h-7 rounded-full border border-columbia-blue"
                                />
                                <div className="bg-light-cyan/30 rounded-xl px-4 py-2.5 flex-1">
                                    <p className="text-xs font-semibold text-gunmetal">{comment.userId?.username}</p>
                                    <p className="text-sm text-slate-gray mt-0.5">{comment.text}</p>
                                </div>
                            </div>
                        ))}
                        {comments.length === 0 && (
                            <p className="text-center text-cadet-gray text-sm py-4">No comments yet</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default PostCard;
