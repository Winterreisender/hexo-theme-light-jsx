export default function Covers({item}) {
  const photos = item.photos.length ? item.photos : [item.photos,];
  return <div className="gallery">
    <div className="photoset">
      {
        photos.map((x)=> <a key={x} data-fancybox="gallery" href={x}>
          <img src={x} />
        </a>)
      }
    </div>

    <div className="control">
      <div className="prev"></div>
      <div className="next"></div>
    </div>
  </div>
}
