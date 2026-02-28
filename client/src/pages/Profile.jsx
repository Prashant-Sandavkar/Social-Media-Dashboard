import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Header from '../components/Header';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Profile = () => {
    const { username } = useParams();
    const { user: currentUser } = useAuth();
    const [profile, setProfile] = useState(null);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isFollowing, setIsFollowing] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data } = await api.get(`/users/${username}`);
                setProfile(data.user);
                setPosts(data.posts);
                setIsFollowing(data.user.followers?.some(f => f._id === currentUser?._id));
            } catch {
                setProfile(getDemoProfile(username));
                setPosts([]);
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, [username]);

    const handleFollow = async () => {
        try {
            const { data } = await api.post('/follow', { targetUserId: profile._id });
            setIsFollowing(data.isFollowing);
            toast.success(data.isFollowing ? 'Following!' : 'Unfollowed');
        } catch {
            toast.error('Action failed');
        }
    };

    if (loading) return <div className="flex-1"><Header title="Profile" /><LoadingSpinner /></div>;

    const isOwn = currentUser?.username === username;

    return (
        <div className="flex-1 min-h-screen bg-gradient-to-br from-light-cyan/20 via-white to-columbia-blue/10">
            <Header title="Profile" subtitle={`@${username}`} />
            <div className="p-8 max-w-4xl mx-auto">
                <div className="bg-white rounded-2xl border border-columbia-blue/30 shadow-sm overflow-hidden animate-fade-in">
                    <div className="h-32 bg-gradient-to-r from-gunmetal via-slate-gray to-cadet-gray" />
                    <div className="px-8 pb-8">
                        <div className="flex items-end gap-6 -mt-12">
                            <img src={profile?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${username}`} alt="" className="w-24 h-24 rounded-full border-4 border-white shadow-lg" />
                            <div className="flex-1 pt-14 flex items-center justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-gunmetal">{profile?.username}</h2>
                                    <p className="text-sm text-cadet-gray">{profile?.bio || 'No bio yet'}</p>
                                </div>
                                {!isOwn && (
                                    <button onClick={handleFollow} className={isFollowing ? 'btn-primary' : 'btn-secondary'}>
                                        {isFollowing ? 'Following' : 'Follow'}
                                    </button>
                                )}
                            </div>
                        </div>
                        <div className="flex gap-8 mt-6 pt-6 border-t border-columbia-blue/20">
                            <div className="text-center"><p className="text-xl font-bold text-gunmetal">{posts.length}</p><p className="text-xs text-cadet-gray">Posts</p></div>
                            <div className="text-center"><p className="text-xl font-bold text-gunmetal">{profile?.followers?.length || 0}</p><p className="text-xs text-cadet-gray">Followers</p></div>
                            <div className="text-center"><p className="text-xl font-bold text-gunmetal">{profile?.following?.length || 0}</p><p className="text-xs text-cadet-gray">Following</p></div>
                        </div>
                    </div>
                </div>
                <div className="mt-8 space-y-6">
                    {posts.map((post, i) => <PostCard key={post._id} post={post} delay={i * 50} />)}
                    {posts.length === 0 && <p className="text-center text-cadet-gray py-12">No posts yet</p>}
                </div>
            </div>
        </div>
    );
};

const getDemoProfile = (username) => ({
    _id: 'demo',
    username,
    bio: 'Social media enthusiast & content creator',
    avatarUrl: `https://api.dicebear.com/7.x/initials/svg?seed=${username}`,
    followers: [],
    following: [],
});

export default Profile;
