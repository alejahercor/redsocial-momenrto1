import React from 'react';
import Navbar from './components/Navbar.jsx';
import Post from './components/Post.jsx';
import ProfileCard from './components/ProfileCard.jsx';
import UpcomingEventsCard from './components/UpcomingEventsCard.jsx';
import FriendRequestCard from './components/FriendRequestCard.jsx';
import AccordionMenu from './components/AccordionMenu.jsx';
import InterestsCard from './components/InterestsCard.jsx';
import PostCreator from './components/PostCreator.jsx';
import Footer from './components/Footer.jsx';

// Datos simulados para las publicaciones
const posts = [
  {
    author: 'John Doe',
    time: '1 min',
    content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    avatar: 'https://www.w3schools.com/w3images/avatar2.png',
    images: [
      { src: 'https://www.w3schools.com/w3images/lights.jpg', alt: 'Northern Lights' },
      { src: 'https://www.w3schools.com/w3images/nature.jpg', alt: 'Nature' },
    ],
  },
  {
    author: 'Jane Doe',
    time: '16 min',
    content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    avatar: 'https://www.w3schools.com/w3images/avatar5.png',
    images: [],
  },
  {
    author: 'Angie Jane',
    time: '32 min',
    content: 'Have you seen this? Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    avatar: 'https://www.w3schools.com/w3images/avatar6.png',
    images: [
      { src: 'https://www.w3schools.com/w3images/nature.jpg', alt: 'Nature' },
    ],
  },
];

function App() {
  return (
    <>
      <Navbar />
      <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>
        <div className="w3-row">
          {/* Columna de la izquierda */}
          <div className="w3-col m3">
            <ProfileCard />
            <br />
            <AccordionMenu />
            <br />
            <InterestsCard />
            <br />
          </div>

          {/* Columna del medio */}
          <div className="w3-col m7">
            <PostCreator />
            {posts.map((post, index) => (
              <Post
                key={index}
                author={post.author}
                time={post.time}
                content={post.content}
                images={post.images}
                avatar={post.avatar}
              />
            ))}
          </div>

          {/* Columna de la derecha */}
          <div className="w3-col m2">
            <UpcomingEventsCard />
            <br />
            <FriendRequestCard />
            <br />
            {/* Tarjeta de Ads y el Bug */}
            <div className="w3-card w3-round w3-white w3-padding-16 w3-center">
              <p>ADS</p>
            </div>
            <br />
            <div className="w3-card w3-round w3-white w3-padding-32 w3-center">
              <p><i className="fa fa-bug w3-xxlarge"></i></p>
            </div>
          </div>
        </div>
      </div>
      <br />
      <Footer />
    </>
  );
}

export default App;