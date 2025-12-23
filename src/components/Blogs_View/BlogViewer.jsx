import './BlogViewer.css'

function BlogViewer() {
  return (
    
    <div className="blog-details">
            <div className="blog-detailer">
                <div className="blog-heading">
                    <h4>Sample Blog Title</h4>
                </div>
                <div className="blog-post">
                    Posted by : <span className="green">admin</span> / On : <span className="green">April 10, 2019</span>
                </div>

                <div className="blog-image12 mt-4">
                    <img src="/banner1.webp" alt="Blog image" className="img-fluid" />
                </div>

                <div className="blog-description mt-4">
                    <p>
                        This is a static version of the blog description. Replace this content with your actual blog
                        content or connect it back to your server-side code when needed.
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum, repellendus.
                        Praesentium, animi magni! Dolore, voluptas.
                    </p>
                </div>

            </div>
        </div>
  )
}

export default BlogViewer