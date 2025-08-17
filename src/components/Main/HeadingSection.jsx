import React from 'react'
import "./HeadingSection.css"

function HeadingSection(props) {
  return (
    <div class="bread-crumbs mt-0">
        <div class="bread-crumb-content">
            <h5>{props.title}</h5>
            <p>{props.paragraph}</p>
        </div>
    </div>
  )
}

export default HeadingSection