import { prototypeUrl } from './config.js'
import { databaseLinks, diagrams, documentGroups, journeys, roles, sharedRules, systems } from './content.js'

const systemById = new Map(systems.map(system => [system.id, system]))
const guideLink = (label, url) => url.startsWith('#')
  ? `<a href="${url}">${label} <span aria-hidden="true">↓</span></a>`
  : `<a href="${url}" target="_blank" rel="noopener">${label} <span class="icon-external" aria-hidden="true"></span></a>`

function documentList(links) {
  return links.map(([label, url]) => `<li>${guideLink(label, url)}</li>`).join('')
}

function systemLinks(ids) {
  return ids.map(id => {
    const { name, number, short } = systemById.get(id)
    return `<a class="system-ref" href="#system-${id}" aria-label="${number} ${name}">${number} ${short}</a>`
  }).join('')
}

document.querySelectorAll('[data-prototype]').forEach(link => { link.href = prototypeUrl })

document.querySelector('#role-list').innerHTML = `
  <div class="role-head" aria-hidden="true"><span>บทบาท</span><span>สิทธิ์และความรับผิดชอบ</span><span>ระบบที่เกี่ยวข้อง</span></div>
  <ul class="role-list">${roles.map(([name, code, description, related]) => `
    <li class="role-row">
      <div><h3>${name}</h3><code>${code}</code></div>
      <p>${description}</p>
      <div class="system-refs">${systemLinks(related)}</div>
    </li>`).join('')}
  </ul>
  <p class="source-link">${guideLink('ดู Role &amp; Permission Catalog ในแท็บ Overview', sharedRules)}</p>`

document.querySelector('#system-list').innerHTML = systems.map(system => `
  <details id="system-${system.id}" name="system-detail"${system.id === 'access' ? ' open' : ''}>
    <summary>
      <span class="system-number">${system.number}</span>
      <span class="system-title"><strong>${system.name}</strong><small>${system.short}</small></span>
      <span class="system-purpose">${system.purpose}</span>
      <span class="detail-toggle" aria-hidden="true"></span>
    </summary>
    <div class="system-detail">
      <div class="system-detail-copy">
        <p class="system-actors"><strong>ผู้เกี่ยวข้อง</strong> ${system.actors}</p>
        <dl class="system-comparison">
          <div><dt>ตาม System Design</dt><dd>${system.design}</dd></div>
          <div><dt>ทดลองได้ใน V5.1.1</dt><dd>${system.demo}</dd></div>
        </dl>
        <p class="related-label">เชื่อมกับระบบ</p>
        <div class="system-refs">${systemLinks(system.connects)}</div>
        <ul class="document-list system-docs">${documentList([
          ['Google Docs · ข้อกำหนดระบบ', system.docsUrl],
          ['ERD รายระบบ', system.erdUrl],
          ['Data Dictionary รายระบบ', system.dictionaryUrl],
        ])}</ul>
      </div>
      <figure class="module-screen">
        <a href="./assets/screens/${system.id}.webp" target="_blank" rel="noopener" aria-label="เปิดภาพเต็ม: ${system.shot}">
          <img src="./assets/screens/${system.id}.webp" width="615" height="990" loading="lazy" alt="${system.shot}">
        </a>
        <figcaption>ภาพอ้างอิงจาก V2 เดิม · ${system.shot} · ดู UI ล่าสุดจากลิงก์เปิดต้นแบบ</figcaption>
      </figure>
    </div>
  </details>`).join('')

const journeyList = document.querySelector('#journey-list')
journeyList.innerHTML = `
  <div class="journey-controls" role="group" aria-label="เลือกสถานการณ์">
    ${journeys.map(({ title }, index) => `<button type="button" aria-pressed="false" aria-controls="journey-panel" data-journey="${index}">${title}</button>`).join('')}
  </div>
  <div class="journey-panel" id="journey-panel" aria-live="polite"></div>`
const journeyButtons = [...journeyList.querySelectorAll('button')]

function showJourney(index) {
  const journey = journeys[index]
  journeyButtons.forEach((button, buttonIndex) => button.setAttribute('aria-pressed', String(buttonIndex === index)))
  journeyList.querySelector('#journey-panel').innerHTML = `
    <h3>${journey.title}</h3>
    <ol class="journey-steps">${journey.steps.map(([actor, action], stepIndex) => `
      <li>
        <span class="step-number" aria-hidden="true">${stepIndex + 1}</span>
        <strong>${actor}</strong>
        <p>${action}</p>
      </li>`).join('')}</ol>
    <div class="journey-systems"><span>ระบบที่เกี่ยวข้อง</span><div class="system-refs">${systemLinks(journey.systems)}</div></div>`
}

journeyButtons.forEach((button, index) => button.addEventListener('click', () => showJourney(index)))
showJourney(0)

document.querySelector('#database-links').innerHTML = databaseLinks.map(([label, url]) => guideLink(label, url)).join('')
document.querySelector('#diagram-list').innerHTML = documentList(diagrams)
document.querySelector('#document-groups').innerHTML = documentGroups.map(group => `
  <section class="document-group" id="${group.id}">
    <h3>${group.title}</h3>
    <p>${group.description}</p>
    <ul class="document-list">${documentList(group.links)}</ul>
    ${group.referenceLinks ? `<details class="index-details"><summary>เอกสารสำหรับตรวจย้อนหลัง</summary><ul class="document-list">${documentList(group.referenceLinks)}</ul></details>` : ''}
  </section>`).join('')

function openLinkedSystem(hash) {
  if (!hash.startsWith('#system-')) return
  const system = document.getElementById(hash.slice(1))
  if (system) system.open = true
}

document.addEventListener('click', event => {
  const link = event.target.closest('a.system-ref')
  if (link && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) openLinkedSystem(link.hash)
})
window.addEventListener('hashchange', () => {
  openLinkedSystem(location.hash)
  if (location.hash.startsWith('#system-')) {
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }
})
openLinkedSystem(location.hash)
