import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdvancedFetchingDemo = () => {
    const [users, setUsers] = useState([]);
    const [selectedUserId, setSelectedUserId] = useState('');
    const [userPosts, setUserPosts] = useState([]);
    const [loading, setLoading] = useState({
        users: true,
        posts: false
    });
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Fetch semua users menggunakan Axios
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(prev => ({ ...prev, users: true }));
                setError(null);

                console.log('Fetching users...');

                // Axios otomatis handle JSON parsing dan error status
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');

                console.log('Users berhasil diambil:', response.data);
                setUsers(response.data);

            } catch (err) {
                console.error('Error fetching users:', err);
                setError(`Gagal mengambil data users: ${err.message}`);
            } finally {
                setLoading(prev => ({ ...prev, users: false }));
            }
        };

        fetchUsers();
    }, []);

    // Fetch posts berdasarkan user ID (dependent fetching)
    useEffect(() => {
        if (!selectedUserId) return;

        const fetchUserPosts = async () => {
            try {
                setLoading(prev => ({ ...prev, posts: true }));
                setError(null);

                console.log(`Fetching posts untuk user ${selectedUserId}...`);

                const response = await axios.get(
                    `https://jsonplaceholder.typicode.com/posts?userId=${selectedUserId}`
                );

                console.log('Posts berhasil diambil:', response.data);
                setUserPosts(response.data);

            } catch (err) {
                console.error('Error fetching posts:', err);
                setError(`Gagal mengambil posts: ${err.message}`);
            } finally {
                setLoading(prev => ({ ...prev, posts: false }));
            }
        };

        fetchUserPosts();
    }, [selectedUserId]); // Dependency: re-fetch ketika selectedUserId berubah

    // Filter users berdasarkan search term
    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Reset selection
    const resetSelection = () => {
        setSelectedUserId('');
        setUserPosts([]);
        setSearchTerm('');
    };

    return (
        <div className="advanced-fetching-demo">
            <h2>Advanced Data Fetching Demo</h2>
            <p>Dependent fetching, search, dan optimisasi dengan Axios</p>

            {/* Search Box */}
            <div className="search-section">
                <input
                    type="text"
                    placeholder="Cari user berdasarkan nama atau email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                <button onClick={resetSelection} className="btn btn-secondary">
                    Reset
                </button>
            </div>

            {/* Users List */}
            <div className="users-section">
                <h3>Daftar Users</h3>

                {loading.users ? (
                    <div className="loading-state">
                        <div className="spinner"></div>
                        <p>Memuat daftar users...</p>
                    </div>
                ) : error ? (
                    <div className="error-state">
                        <p>{error}</p>
                    </div>
                ) : (
                    <div className="users-grid">
                        {filteredUsers.map(user => (
                            <div
                                key={user.id}
                                className={`user-card ${selectedUserId === user.id.toString() ? 'selected' : ''}`}
                                onClick={() => setSelectedUserId(user.id.toString())}
                            >
                                <h4>{user.name}</h4>
                                <p>{user.email}</p>
                                <p>{user.company.name}</p>
                                <p>{user.website}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* User Posts */}
            {selectedUserId && (
                <div className="posts-section">
                    <h3>Posts dari User {selectedUserId}</h3>
                    
                    {loading.posts ? (
                        <div className="loading-state">
                            <div className="spinner"></div>
                            <p>Memuat posts...</p>
                        </div>
                    ) : error ? (
                        <div className="error-state">
                            <p>{error}</p>
                        </div>
                    ) : userPosts.length > 0 ? (
                        <div className="posts-grid">
                            {userPosts.map(post => (
                                <div key={post.id} className="post-card">
                                    <h4>{post.title}</h4>
                                    <p>{post.body}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>User ini belum membuat post</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdvancedFetchingDemo;