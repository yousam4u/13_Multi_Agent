'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const reading = require('../reading.js');
const pdfLib = require('../vendor/pdf-lib.min.js');
const fontkit = require('../vendor/fontkit.umd.min.js');
const { createBookPdf } = require('../pdf-export.js');
const expected = [
  ['essay','serif',11,19,20,18,22,24], ['novel','serif',10.5,17.5,20,16,19,21],
  ['graphic','sans',10,13,16,12,15,17], ['textbook','sans',11.5,19,20,16,19,21],
  ['picture','serif',17,25,18,14,16,18], ['story','serif',14,23,20,18,20,22]
];
const specimen = {
  title:'종이배', grade:'초등 3학년', readingLevel:'middle', minutes:40,
  lessons:[{title:'첫 장',goal:'물의 흐름을 관찰한다.',body:Array(65).fill('종이배가 물 위로 천천히 나아갔다.').join('\n'),activity:'장면을 그려 보자.',reflection:'물의 방향을 말해 보자.',teacher:'관찰 결과를 나눈다.'}]
};
async function run(){
  for(const [key,font,size,leading,inner,outer,top,bottom] of expected){
    const p=structuredClone(specimen);
    reading.applyGenre(p,key);
    const saved=JSON.parse(JSON.stringify(p));
    for(const kind of ['student','teacher']){
      const layout=reading.layout(saved,kind);
      assert.deepEqual([layout.font,layout.size,layout.leading,layout.inner,layout.outer,layout.top,layout.bottom],[font,size,leading,inner,outer,top,bottom]);
      const filename=reading.fontFile(saved);
      const fontBytes=fs.readFileSync(path.join(__dirname,'..','assets',filename));
      const result=await createBookPdf(saved,kind,{pdfLib,fontkit,fontBytes});
      const doc=await pdfLib.PDFDocument.load(result.bytes);
      assert(doc.getPageCount()>3);
      for(const page of doc.getPages()){
        assert(Math.abs(page.getWidth()-148*72/25.4)<0.001);
        assert(Math.abs(page.getHeight()-210*72/25.4)<0.001);
      }
      if(process.env.GENRE_PROOFS){
        fs.writeFileSync(path.join(process.env.GENRE_PROOFS,key+'-'+kind+'.pdf'),result.bytes);
      }
    }
  }
  const p=structuredClone(specimen);p.font='serif';
  assert.deepEqual(reading.layout(p),{font:'serif',size:14,leading:23.8,a5:false});
  assert.equal(reading.layout(p,'teacher').size,12);
  assert.equal(reading.layout({...p,genre:'unknown'}).a5,false);
  reading.applyGenre(p,'novel');p.font='sans';
  assert.equal(reading.fontFile(p),'Pretendard-Regular.ttf');
  reading.applyGenre(p,'story');assert.equal(p.font,'serif');
  reading.applyGenre(p,'');assert.equal(reading.layout(p).a5,false);
  console.log('PASS six saved presets, twelve PDF exports, font override and legacy grade layout');
}
run().catch(err=>{console.error(err);process.exitCode=1;});
