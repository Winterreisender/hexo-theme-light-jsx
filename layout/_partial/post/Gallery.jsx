export default function Gallery({item}) {
  const photos = item.photos.length ? item.photos : [item.photos,];
  return <div className="gallery">
    <div className="photoset">
      {
        photos.map((x)=><img key={x} src={x} />)
      }
    </div>

    <div className="control">
      <div className="prev"></div>
      <div className="next"></div>
    </div>
  </div>
}
