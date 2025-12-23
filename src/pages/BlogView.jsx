import React from 'react'
import HeadingSection from '../components/Main/HeadingSection'
import BlogViewer from '../components/Blogs_View/BlogViewer'

function BlogView() {
  return (
    <>
    <HeadingSection title="Blog" paragraph="Blog / Blog View" />
    <BlogViewer></BlogViewer>
    </>
  )
}

export default BlogView