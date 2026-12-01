// NOTICE!! DO NOT USE ANY OF THIS JAVASCRIPT
// IT'S ALL JUST JUNK FOR OUR DOCS!
// ++++++++++++++++++++++++++++++++++++++++++

;(function () {
  'use strict'

  function makeArray(list) {
    return [].slice.call(list)
  }

  // Tooltip and popover demos
  makeArray(document.querySelectorAll('.tooltip-demo')).forEach(function (tooltip) {
    new bootstrap.Tooltip(tooltip, {
      selector: '[data-bs-toggle="tooltip"]',
    })
  })

  makeArray(document.querySelectorAll('[data-bs-toggle="popover"]')).forEach(function (popover) {
    new bootstrap.Popover(popover, { sanitize: false })
  })

  // Demos within modals
  makeArray(document.querySelectorAll('.tooltip-test')).forEach(function (tooltip) {
    new bootstrap.Tooltip(tooltip)
  })

  makeArray(document.querySelectorAll('.popover-test')).forEach(function (popover) {
    new bootstrap.Popover(popover)
  })

  // Indeterminate checkbox example
  makeArray(document.querySelectorAll('.bd-example-indeterminate [type="checkbox"]')).forEach(function (checkbox) {
    checkbox.indeterminate = true
  })

  // Disable empty links in docs examples
  makeArray(document.querySelectorAll('.bd-content [href="#"]')).forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault()
    })
  })

  // Modal relatedTarget demo
  var exampleModal = document.getElementById('exampleModal')
  if (exampleModal) {
    exampleModal.addEventListener('show.bs.modal', function (event) {
      var button = event.relatedTarget // Button that triggered the modal
      var recipient = button.getAttribute('data-whatever') // Extract info from data-* attributes

      // Update the modal's content.
      var modalTitle = exampleModal.querySelector('.modal-title')
      var modalBodyInput = exampleModal.querySelector('.modal-body input')

      modalTitle.innerHTML = 'New message to ' + recipient
      modalBodyInput.value = recipient
    })
  }

  // Activate animated progress bar
  makeArray(document.querySelectorAll('.bd-toggle-animated-progress > .progress-bar-striped')).forEach(function (progressBar) {
    progressBar.addEventListener('click', function () {
      if (progressBar.classList.contains('progress-bar-animated')) {
        progressBar.classList.remove('progress-bar-animated')
      } else {
        progressBar.classList.add('progress-bar-animated')
      }
    })
  })

  anchors.options = {
    icon: '#',
  }
  // Docs screen reader testing mode: skip automatic anchors generation
  // to avoid focus management conflicts during accessibility testing (eg. navbar mobile isolation)
  const isSRTesting = document.body.classList.contains('sr-testing')
  if (!isSRTesting) {
    anchors.add('.bd-content > h2, .bd-content > h3, .bd-content > h4, .bd-content > h5')
  }

  // Wrap inner
  makeArray(document.querySelectorAll('.bd-content > h2, .bd-content > h3, .bd-content > h4, .bd-content > h5')).forEach(function (hEl) {
    hEl.innerHTML = '<span class="bd-content-title">' + hEl.innerHTML + '</span>'
  })

  // Indice di pagina: segna il titolo h2 che si sta leggendo, come l'indice di Dev Kit Italia.
  // Attivo l'ultimo titolo salito sopra il 30% della finestra; in cima alla pagina il primo,
  // in fondo l'ultimo (sulle pagine corte gli ultimi titoli non arrivano mai in alto).
  var tocLinks = makeArray(document.querySelectorAll('#toc a[href^="#"]'))
  if (tocLinks.length) {
    var tocTargets = tocLinks.map(function (link) {
      return document.getElementById(decodeURIComponent(link.hash.slice(1)))
    })
    var updateToc = function () {
      var line = window.innerHeight * 0.3
      var current = 0
      tocTargets.forEach(function (target, i) {
        if (target && target.getBoundingClientRect().top <= line) {
          current = i
        }
      })
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = tocTargets.length - 1
      }
      tocLinks.forEach(function (link, i) {
        link.classList.toggle('active', i === current)
        if (i === current) {
          link.setAttribute('aria-current', 'location')
        } else {
          link.removeAttribute('aria-current')
        }
      })
    }
    var tocTicking = false
    window.addEventListener(
      'scroll',
      function () {
        if (!tocTicking) {
          tocTicking = true
          window.requestAnimationFrame(function () {
            updateToc()
            tocTicking = false
          })
        }
      },
      { passive: true }
    )
    window.addEventListener('resize', updateToc)
    updateToc()
  }
})()
