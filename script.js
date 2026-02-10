const e = 2.7183;
const r = 8.4611 * (10 ** -5);

function calculateRateOfGrowth() {
    let P0 = parseFloat(document.getElementById("input-P0").value); 
    let t = parseFloat(document.getElementById("input-time").value);

    let P = P0 * (e ** (r * t));

    let output = `The Final population is ${P}`;
    document.getElementById("result-growth").innerText = output;
}