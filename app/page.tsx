'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TailSpin } from 'react-loader-spinner';
import { FaUsers, FaImages, FaListAlt, FaComments, FaPhotoVideo, FaEnvelope } from 'react-icons/fa';
import './globals.css';

export default function Home() {
  const [data, setData] = useState({
    users: [],
    posts: [],
    comments: [],
    albums: [],
    photos: [],
    todos: []
  });
  
  const [loading, setLoading] = useState({
    users: true,
    posts: true,
    comments: true,
    albums: true,
    photos: true,
    todos: true
  });

  const [activeSection, setActiveSection] = useState('overview');

  // Função para buscar dados da API
  const fetchData = async (endpoint, dataKey) => {
    try {
      const response = await axios.get(`https://jsonplaceholder.typicode.com/${endpoint}`);
      setData(prev => ({ ...prev, [dataKey]: response.data.slice(0, 5) }));
      setLoading(prev => ({ ...prev, [dataKey]: false }));
    } catch (error) {
      console.error(`Erro ao buscar ${dataKey}:`, error);
      setLoading(prev => ({ ...prev, [dataKey]: false }));
    }
  };

  // Buscar todos os dados quando o componente montar
  useEffect(() => {
    fetchData('users', 'users');
    fetchData('posts', 'posts');
    fetchData('comments', 'comments');
    fetchData('albums', 'albums');
    fetchData('photos', 'photos');
    fetchData('todos', 'todos');
  }, []);

  // Estatísticas para o dashboard
  const stats = {
    totalUsers: data.users.length,
    totalPosts: data.posts.length,
    totalComments: data.comments.length,
    totalAlbums: data.albums.length,
    totalPhotos: data.photos.length,
    totalTodos: data.todos.length
  };

  return (
    <div className="app-container">
      {/* Cabeçalho */}
      <header className="header">
        <div className="header-content">
          <h1 className="main-title">📊 Dashboard do Kel - Consumo de API</h1>
          <p className="subtitle">Demonstração de consumo múltiplo da JSONPlaceholder API</p>
        </div>
        <div className="status-indicator">
          <span className="status-dot active"></span>
          <span>API Online</span>
        </div>
      </header>

      {/* Barra de Navegação */}
      <nav className="nav-bar">
        <button 
          className={`nav-btn ${activeSection === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveSection('overview')}
        >
          📈 Visão Geral
        </button>
        <button 
          className={`nav-btn ${activeSection === 'users' ? 'active' : ''}`}
          onClick={() => setActiveSection('users')}
        >
          <FaUsers /> Usuários
        </button>
        <button 
          className={`nav-btn ${activeSection === 'posts' ? 'active' : ''}`}
          onClick={() => setActiveSection('posts')}
        >
          📝 Posts
        </button>
        <button 
          className={`nav-btn ${activeSection === 'comments' ? 'active' : ''}`}
          onClick={() => setActiveSection('comments')}
        >
          <FaComments /> Comentários
        </button>
        <button 
          className={`nav-btn ${activeSection === 'photos' ? 'active' : ''}`}
          onClick={() => setActiveSection('photos')}
        >
          <FaImages /> Fotos
        </button>
      </nav>

      <main className="main-content">
        {/* Seção de Visão Geral */}
        {activeSection === 'overview' && (
          <div className="overview-section">
            <h2>📋 Recursos da API Consumidos</h2>
            <div className="stats-grid">
              <StatCard 
                icon={<FaUsers />}
                title="Usuários"
                value={stats.totalUsers}
                color="#4CAF50"
                endpoint="/users"
              />
              <StatCard 
                icon="📝"
                title="Posts"
                value={stats.totalPosts}
                color="#2196F3"
                endpoint="/posts"
              />
              <StatCard 
                icon={<FaComments />}
                title="Comentários"
                value={stats.totalComments}
                color="#FF9800"
                endpoint="/comments"
              />
              <StatCard 
                icon={<FaPhotoVideo />}
                title="Álbuns"
                value={stats.totalAlbums}
                color="#9C27B0"
                endpoint="/albums"
              />
              <StatCard 
                icon={<FaImages />}
                title="Fotos"
                value={stats.totalPhotos}
                color="#E91E63"
                endpoint="/photos"
              />
              <StatCard 
                icon={<FaListAlt />}
                title="Tarefas"
                value={stats.totalTodos}
                color="#607D8B"
                endpoint="/todos"
              />
            </div>

            {/* Componentes de Dados */}
            <div className="data-components">
              <div className="component-row">
                <DataComponent 
                  title="👥 Últimos Usuários"
                  data={data.users}
                  loading={loading.users}
                  renderItem={(user) => (
                    <div className="user-card">
                      <FaEnvelope className="user-icon" />
                      <div>
                        <strong>{user.name}</strong>
                        <p>{user.email}</p>
                      </div>
                    </div>
                  )}
                />
                <DataComponent 
                  title="📝 Posts Recentes"
                  data={data.posts}
                  loading={loading.posts}
                  renderItem={(post) => (
                    <div className="post-card">
                      <h4>{post.title.substring(0, 40)}...</h4>
                      <p>{post.body.substring(0, 60)}...</p>
                    </div>
                  )}
                />
              </div>
              
              <div className="component-row">
                <DataComponent 
                  title="💬 Comentários Recentes"
                  data={data.comments}
                  loading={loading.comments}
                  renderItem={(comment) => (
                    <div className="comment-card">
                      <p><strong>{comment.name}</strong></p>
                      <p>{comment.body.substring(0, 80)}...</p>
                      <small>Email: {comment.email}</small>
                    </div>
                  )}
                />
                <DataComponent 
                  title="✅ Tarefas Pendentes"
                  data={data.todos.filter(todo => !todo.completed)}
                  loading={loading.todos}
                  renderItem={(todo) => (
                    <div className="todo-card">
                      <div className="todo-status pending"></div>
                      <div>
                        <p>{todo.title}</p>
                        <small>ID do Usuário: {todo.userId}</small>
                      </div>
                    </div>
                  )}
                />
              </div>
            </div>
          </div>
        )}

        {/* Seção de Usuários Detalhada */}
        {activeSection === 'users' && (
          <UsersSection users={data.users} loading={loading.users} />
        )}

        {/* Seção de Posts Detalhada */}
        {activeSection === 'posts' && (
          <PostsSection posts={data.posts} loading={loading.posts} />
        )}

        {/* Seção de Comentários Detalhada */}
        {activeSection === 'comments' && (
          <CommentsSection comments={data.comments} loading={loading.comments} />
        )}

        {/* Seção de Fotos */}
        {activeSection === 'photos' && (
          <PhotosSection photos={data.photos.slice(0, 12)} loading={loading.photos} />
        )}
      </main>

      <footer className="footer">
        <p>🚀 Dashboard desenvolvido por Kel - Demonstração de consumo de API com React</p>
        <p>API utilizada: <a href="https://jsonplaceholder.typicode.com" target="_blank" rel="noopener noreferrer">JSONPlaceholder</a></p>
      </footer>
    </div>
  );
}

// Componente de Estatística
const StatCard = ({ icon, title, value, color, endpoint }) => (
  <div className="stat-card" style={{ borderTopColor: color }}>
    <div className="stat-icon" style={{ color }}>
      {icon}
    </div>
    <div className="stat-content">
      <h3>{value}</h3>
      <p>{title}</p>
      <small>Endpoint: {endpoint}</small>
    </div>
  </div>
);

// Componente de Dados Reutilizável
const DataComponent = ({ title, data, loading, renderItem }) => (
  <div className="data-component">
    <h3>{title}</h3>
    {loading ? (
      <div className="loading-container">
        <TailSpin height={30} width={30} color="#2196F3" />
      </div>
    ) : (
      <div className="data-list">
        {data.map((item, index) => (
          <div key={index} className="data-item">
            {renderItem(item)}
          </div>
        ))}
      </div>
    )}
  </div>
);

// Componente de Usuários
const UsersSection = ({ users, loading }) => (
  <div className="section-detail">
    <h2>👥 Usuários da Plataforma</h2>
    {loading ? (
      <div className="loading-container full">
        <TailSpin height={50} width={50} color="#4CAF50" />
      </div>
    ) : (
      <div className="users-grid">
        {users.map(user => (
          <div key={user.id} className="user-detail-card">
            <div className="user-avatar">
              {user.name.charAt(0)}
            </div>
            <div className="user-info">
              <h3>{user.name}</h3>
              <p><FaEnvelope /> {user.email}</p>
              <p>📞 {user.phone}</p>
              <p>🏢 {user.company.name}</p>
              <p>🌐 {user.website}</p>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

// Componente de Posts
const PostsSection = ({ posts, loading }) => (
  <div className="section-detail">
    <h2>📝 Posts Recentes</h2>
    {loading ? (
      <div className="loading-container full">
        <TailSpin height={50} width={50} color="#2196F3" />
      </div>
    ) : (
      <div className="posts-list">
        {posts.map(post => (
          <div key={post.id} className="post-detail-card">
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <div className="post-meta">
              <span>ID do Usuário: {post.userId}</span>
              <span>Post ID: {post.id}</span>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

// Componente de Comentários
const CommentsSection = ({ comments, loading }) => (
  <div className="section-detail">
    <h2>💬 Comentários</h2>
    {loading ? (
      <div className="loading-container full">
        <TailSpin height={50} width={50} color="#FF9800" />
      </div>
    ) : (
      <div className="comments-list">
        {comments.map(comment => (
          <div key={comment.id} className="comment-detail-card">
            <div className="comment-header">
              <strong>{comment.name}</strong>
              <small>Post ID: {comment.postId}</small>
            </div>
            <p className="comment-body">{comment.body}</p>
            <div className="comment-footer">
              <span>✉️ {comment.email}</span>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);

// Componente de Fotos
const PhotosSection = ({ photos, loading }) => (
  <div className="section-detail">
    <h2>📸 Galeria de Fotos</h2>
    {loading ? (
      <div className="loading-container full">
        <TailSpin height={50} width={50} color="#E91E63" />
      </div>
    ) : (
      <div className="photos-grid">
        {photos.map(photo => (
          <div key={photo.id} className="photo-card">
            <img 
              src={photo.thumbnailUrl} 
              alt={photo.title}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/150/cccccc/969696?text=Image+Not+Found';
              }}
            />
            <div className="photo-info">
              <p>{photo.title.substring(0, 30)}...</p>
              <small>Album ID: {photo.albumId}</small>
            </div>
          </div>
        ))}
      </div>
    )}
  </div>
);
