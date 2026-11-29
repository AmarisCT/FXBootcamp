/* ---- Membership page (informational: no prices, no gating yet. See ROADMAP.md "Coins and paid membership") ---- */
function viewMembership(){
  const paid=COURSES.filter(c=>PAID_LEVELS.includes(c.level));
  APP().innerHTML=`<div class="crumbs">MEMBERSHIP</div><h1>Free to learn. Membership to go deeper.</h1>
  <p class="lede" style="max-width:58ch">The basics, the practice tools and the strategy check are free and stay free. Membership is for the Advanced and Professional courses.</p>
  <div class="grid g2"><div class="card"><div class="eyebrow">Free</div><h3>Everything you need to start</h3><ul class="plain"><li>Start here and Build your toolkit courses</li><li>Paper trading and the automatic journal</li><li>The strategy check and your personal plan</li><li>Chart trainer and calculators</li><li>First lesson of every Pro course</li></ul></div>
  <div class="card" style="border-left:6px solid var(--accent)"><div class="eyebrow">Member <span class="protag">PRO</span></div><h3>Go deeper</h3><ul class="plain"><li>All Go deeper and Advanced courses</li><li>New courses every week</li><li>Certificates of completion</li><li>Use your coins for a discount</li></ul></div></div>
  <div class="call Rule" style="margin-top:18px"><b class="lab">Opening soon</b>Membership is not open yet, so nothing is locked and there is nothing to buy. Keep learning and collecting <a href="#rewards">coins</a>: they will count toward a discount when it opens.</div>
  <h2 style="margin-top:24px">Courses in membership</h2><div class="clist">${paid.map(courseRow).join('')||'<div class="muted">Coming soon.</div>'}</div>
  <p class="muted small" style="margin-top:18px">Education only, not financial advice. Learning does not promise profit.</p>`}
