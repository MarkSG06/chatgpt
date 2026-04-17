const btn = document.getElementById("start");

btn.onclick = async () => {
    btn.disabled = true;

    const pc = new RTCPeerConnection();

    pc.ontrack = (event) => {
        const audio = document.createElement("audio");
        audio.srcObject = event.streams[0];
        audio.autoplay = true;
    };

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    stream.getTracks().forEach(track => pc.addTrack(track, stream));

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    const res = await fetch("http://localhost:3000/realtime", {
        method: "POST",
        headers: {
            "Content-Type": "application/sdp"
        },
        body: offer.sdp
    });

    const answer = await res.text();

    console.log("ANSWER:", answer);

    await pc.setRemoteDescription({
        type: "answer",
        sdp: answer
    });

    console.log("Conectado, habla ahora");
};