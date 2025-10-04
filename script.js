let wheel = new Winwheel({
  numSegments: 6,
  outerRadius: 200,
  segments: [
    { fillStyle: '#e74c3c', text: 'خصم 10%' },
    { fillStyle: '#2ecc71', text: 'منتج مجاني' },
    { fillStyle: '#3498db', text: 'شحن مجاني' },
    { fillStyle: '#f1c40f', text: 'خصم 20%' },
    { fillStyle: '#9b59b6', text: 'حظاً أوفر' },
    { fillStyle: '#1abc9c', text: 'هدية مفاجئة' }
  ],
  animation: {
    type: 'spinToStop',
    duration: 5,
    spins: 8,
    callbackFinished: showResult
  }
});

function spinWheel() {
  wheel.startAnimation();
}

function showResult(indicatedSegment) {
  const prize = indicatedSegment.text;
  document.getElementById('result').innerHTML = `🎁 جائزتك: ${prize}<br><a href="https://wa.me/972XXXXXXXXX?text=ربحت ${prize} من دولاب الحظ!" target="_blank">راسلنا عبر واتساب</a>`;
}