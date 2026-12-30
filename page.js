const $ = id => document.getElementById(id);
const settings = size => ({ size, rings: $('rings').value, strands: $('strands').value, line: $('line').value,
  ink: $('ink').value, ink2: $('ink2').value, paper: $('clear').checked ? '' : $('paper').value });
function draw() {
  $('art').innerHTML = Rosette.rosette($('word').value, settings(600));
  $('o1').textContent = $('rings').value; $('o2').textContent = $('strands').value; $('o3').textContent = $('line').value;
}
function save(blob, ext) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'rosette-' + ($('word').value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'blank') + '.' + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
$('f').addEventListener('input', draw);
$('f').addEventListener('submit', e => e.preventDefault());
$('svg').onclick = () => save(new Blob([Rosette.rosette($('word').value, settings(1200))], { type: 'image/svg+xml' }), 'svg');
$('png').onclick = () => {
  const img = new Image(), url = URL.createObjectURL(new Blob([Rosette.rosette($('word').value, settings(2000))], { type: 'image/svg+xml' }));
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = c.height = 2000;
    c.getContext('2d').drawImage(img, 0, 0); URL.revokeObjectURL(url);
    c.toBlob(b => save(b, 'png'), 'image/png');
  };
  img.src = url;
};
const words = ['Copper', 'Midnight', 'Two dollars', 'Orchard', 'Lucky penny', 'Harbor', 'Mint', 'Thunder', 'Paper boat', 'Grandma', 'Vault', 'Juniper'];
$('luck').onclick = () => { $('word').value = words[Math.floor(Math.random() * words.length)]; $('rings').value = 2 + Math.floor(Math.random() * 4); $('strands').value = 6 + Math.floor(Math.random() * 12); draw(); };
draw();
