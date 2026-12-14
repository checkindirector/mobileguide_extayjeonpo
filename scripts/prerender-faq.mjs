import fs from 'node:fs';
import vm from 'node:vm';

// Publish the same questions in the initial response, interactive guide and JSON-LD.
const target = new URL('../index.html', import.meta.url);
const ctx = {window:{}};
for (const file of ['data', 'booking-faq']) {
  vm.runInNewContext(fs.readFileSync(new URL(`../assets/${file}.js`,import.meta.url),'utf8'),ctx);
}
const {bookingSchema,renderBookingQuestions}=ctx.window.EXTAY;
const structured=bookingSchema();
const html=fs.readFileSync(target,'utf8');
const marker=/<!-- BEGIN BOOKING FAQ -->[\s\S]*?<!-- END BOOKING FAQ -->/;
if (!marker.test(html)) throw Error('Missing booking FAQ markers');
const result=html.replace(marker,()=>`<!-- BEGIN BOOKING FAQ -->
    ${renderBookingQuestions()}
    <script type="application/ld+json">${JSON.stringify(structured).replaceAll('<','\\u003c')}</script>
    <!-- END BOOKING FAQ -->`);
if (html!==result) fs.writeFileSync(target,result);
