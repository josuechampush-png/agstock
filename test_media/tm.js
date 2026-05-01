c.onclick = async () =>{
    filmer = await navigator.mediaDevices.getUserMedia({video: true});
    video.srcObject = filmer;
}

p.onclick = () =>{
    context = canvas.getContext('2d');
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    image = canvas.toDataURL('image/png')
    return image;
}

ps.onclick = () =>{
    image = p.onclick();
    lien = document.createElement('a');
    lien.href = image;
    lien.download = 'photo.png';
    lien.click();
}
