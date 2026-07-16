export const Lists = (props)=> {
    console.log(props);

    //Distruction of props
    const {img_url,name,rating ,description, genre,cast,watch_url} =props.CurElm;
  return(
        <li>
          <img src={img_url} width="600px" height="500px" />
          <div>
            <h1>Name : {name}</h1>
            <h2>Rating : {rating}</h2>
            <p>Summary : {description}</p>
            <p>Genre : {genre}</p>
            <p>Case : {cast}</p>
            <a href={watch_url} target="_blank">
              <button>Watch Now</button>
            </a>
          </div>
        </li>
        )
}