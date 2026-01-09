function pingPong() {
    let output = [];
    
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            output.push("PingPong");
        }
        else if (i % 3 === 0) {
            output.push("Ping");
        }
        else if (i % 5 === 0) {
            output.push("Pong");
        }
        else {
            output.push(i);
        }
    }
    
    console.log(output.join(", "));
    return output;
}

pingPong();
