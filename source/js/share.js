document.querySelectorAll('.share-link').forEach((x) => {
  x.addEventListener("click", (e)=> {
    e.preventDefault();
    const shareData = {
        title: x.dataset.shareTitle,
        url: x.dataset.shareUrl,
        text: ''
    };
    console.debug(shareData);
    if (!navigator.canShare) {
        alert('Web Share API not available')
        return;
    }
    if (!navigator.canShare(shareData)) {
        alert('Share data unsupported, disallowed, or invalid')
        return;
    }
    navigator.share(shareData)
        .catch((e) =>
            alert('Error: ' + e)
        )
  });
});
