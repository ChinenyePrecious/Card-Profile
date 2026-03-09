import React from 'react'
import Card from './Card'

const App = () => {
  const profiles =[
     {
    id: 1,
    name: "Anna Whitten",
    avatar: "/src/assets/Anna Whitten.jpeg",
    headline: "22 y/o Visual artist from New York",
    bio: "I am a visual artist focused on portrait storytelling through mixed media, textured paint, and digital collage. My work explores identity, memory, and quiet emotional moments from everyday life. I spend most weeks sketching in small cafes, photographing street details, and transforming those references into layered compositions. On this page, I share process clips, unfinished studies, and final pieces from current series.",
    verified: true,
    stats: { posts: 200, followers: 6600, following: 200 }
  },
  {
    id: 2,
    name: "Jordan Lee",
    avatar: "/src/assets/Jordan Lee.jpeg",
    headline: "27 y/o Product designer from Seattle",
    bio: "I design digital products with a strong focus on usability, accessibility, and visual clarity. My background combines interface design, UX research, and front-end collaboration, so I enjoy turning rough ideas into clean experiences people actually enjoy using. Here I share design case studies, wireframe breakdowns, prototype walkthroughs, and lessons from real client projects.",
    verified: false,
    stats: { posts: 148, followers: 4200, following: 310 }
  },
  {
    id: 3,
    name: "Maya Patel",
    avatar: "/src/assets/Maya Patel.jpeg",
    headline: "24 y/o Frontend developer from Austin",
    bio: "I am a frontend developer building responsive web apps with React, modern CSS, and performance-first thinking. I enjoy creating interfaces that feel fast, readable, and intuitive on both mobile and desktop. On this profile, I share mini project builds, reusable component patterns, debugging notes, and practical tips I learn while shipping features. I care deeply about clean structure, state management, and writing styles that remain maintainable as projects grow.",
    verified: true,
    stats: { posts: 96, followers: 5300, following: 180 }
  }

  ]
  return (
    <div className='card-container'>
      {profiles.map((profile)=>(
      <Card key={profile.id} name={profile.name} avatar={profile.avatar} headline={profile.headline} bio={profile.bio} verified={profile.verified} post={profile.stats.posts} followers={profile.stats.followers} following={profile.stats.following}/>))}
    </div>
  )
}

export default App
