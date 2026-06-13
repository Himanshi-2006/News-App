import React from 'react'

const NewsItem = (props) => {
    let { title, description, imageUrl, newsUrl, author, date, source } = props;

    return (
      <div className="container">
        <div className="card position-relative">
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            style={{ zIndex: 1, marginLeft: "-40px" }}
          >
            {source}
          </span>

          <img src={imageUrl} className="card-img-top" alt="News" />

          <div className="card-body">
            <h5 className="card-title">
              {title ? title.slice(0, 50) : "No Title"}...
            </h5>

            <p className="card-text">
              {description
                ? description.slice(0, 100)
                : "No description available."}
              ...
            </p>

            <p className="card-text">
              <small className="text-muted">
                By {author ? author : "Unknown"} on{" "}
                {new Date(date).toGMTString()}
              </small>
            </p>

            <a
              href={newsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-primary"
            >
              Read More
            </a>
          </div>
        </div>
      </div>
    );
}

export default NewsItem;
