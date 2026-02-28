import { useState, useRef } from 'react';
import { HiOutlinePhotograph, HiOutlineEmojiHappy, HiOutlineX } from 'react-icons/hi';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';

const CreatePost = ({ onPostCreated }) => {
    const { user } = useAuth();
    const [caption, setCaption] = useState('');
    const [media, setMedia] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const fileRef = useRef(null);

    const handleMediaSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setMedia(file);
            const reader = new FileReader();
            reader.onload = (e) => setPreview(e.target.result);
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!caption.trim() && !media) return;

        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('caption', caption);
            if (media) formData.append('media', media);

            const { data } = await api.post('/posts', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            setCaption('');
            setMedia(null);
            setPreview(null);
            toast.success('Post created!');
            if (onPostCreated) onPostCreated(data);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to create post');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-columbia-blue/50 shadow-sm p-6 animate-fade-in">
            <div className="flex gap-4">
                <img
                    src={user?.avatarUrl || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.username}`}
                    alt={user?.username}
                    className="w-11 h-11 rounded-full border-2 border-columbia-blue flex-shrink-0"
                />
                <div className="flex-1">
                    <textarea
                        value={caption}
                        onChange={(e) => setCaption(e.target.value)}
                        placeholder="What's on your mind?"
                        rows={3}
                        className="w-full resize-none bg-transparent text-gunmetal placeholder-cadet-gray focus:outline-none text-sm leading-relaxed"
                    />

                    {/* Media preview */}
                    {preview && (
                        <div className="relative mt-3 rounded-xl overflow-hidden border border-columbia-blue/30">
                            <img src={preview} alt="Preview" className="w-full max-h-64 object-cover" />
                            <button
                                onClick={() => {
                                    setMedia(null);
                                    setPreview(null);
                                }}
                                className="absolute top-2 right-2 p-1.5 bg-gunmetal/70 rounded-full text-white hover:bg-gunmetal transition-colors"
                            >
                                <HiOutlineX />
                            </button>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-columbia-blue/20">
                        <div className="flex gap-2">
                            <button
                                onClick={() => fileRef.current?.click()}
                                className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-gray hover:bg-light-cyan hover:text-gunmetal transition-all text-sm"
                            >
                                <HiOutlinePhotograph className="text-lg" />
                                <span>Photo</span>
                            </button>
                            <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-slate-gray hover:bg-light-cyan hover:text-gunmetal transition-all text-sm">
                                <HiOutlineEmojiHappy className="text-lg" />
                                <span>Emoji</span>
                            </button>
                        </div>

                        <button
                            onClick={handleSubmit}
                            disabled={loading || (!caption.trim() && !media)}
                            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            {loading ? (
                                <div className="w-4 h-4 border-2 border-gunmetal/30 border-t-gunmetal rounded-full animate-spin" />
                            ) : null}
                            Post
                        </button>
                    </div>

                    <input
                        ref={fileRef}
                        type="file"
                        accept="image/*,video/*"
                        onChange={handleMediaSelect}
                        className="hidden"
                    />
                </div>
            </div>
        </div>
    );
};

export default CreatePost;
