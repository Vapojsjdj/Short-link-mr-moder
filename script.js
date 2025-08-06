import { startCountdown } from 'timer-module';

const totalPages = 5;
let lastActivePage = 1; // Track the currently active page for the timer
let isProgrammaticNavigation = false; // New flag to distinguish navigation from ad clicks

// Helper function to create an ad within an iframe for better isolation
function createAdIframe() {
  const iframe = document.createElement('iframe');
  iframe.width = "468";
  iframe.height = "60";
  iframe.frameBorder = "0";
  iframe.scrolling = "no";
  iframe.marginHeight = "0";
  iframe.marginWidth = "0";
  iframe.allowTransparency = "true";
  iframe.style.display = 'block'; // Ensure it's visible
  iframe.style.margin = '0 auto'; // Center the iframe within its parent container
  iframe.sandbox = 'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation'; // Relax sandbox for ad scripts

  // Write the ad script content into the iframe's document
  iframe.onload = () => {
    const iframeDoc = iframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(`
      <!DOCTYPE html>
      <html>
      <head>
      <style>body { margin: 0; padding: 0; overflow: hidden; }</style>
      </head>
      <body>
      <script type="text/javascript">
        // Define atOptions within the iframe's scope
        var atOptions = {
          'key' : '2ca884a30708465e72b047020d8286a5',
          'format' : 'iframe',
          'height' : 60,
          'width' : 468,
          'params' : {}
        };
      </script>
      <script type="text/javascript" src="//www.highperformanceformat.com/2ca884a30708465e72b047020d8286a5/invoke.js"></script>
      </body>
      </html>
    `);
    iframeDoc.close();
  };
  return iframe;
}

// Helper function to trigger the pop-under ad
function triggerPopUnderAd() {
  const popUnderScript = document.createElement('script');
  popUnderScript.type = 'text/javascript';
  popUnderScript.src = '//pl27317160.profitableratecpm.com/2e/d5/0d/2ed50d8e7a4c7e301371faafd774e925.js';
  document.head.appendChild(popUnderScript);
  // Clean up script tag after appending to avoid cluttering the head
  popUnderScript.onload = () => popUnderScript.remove();
}

// إنشاء الصفحات تلقائياً
for (let i = 1; i <= totalPages; i++) {
  const pageDiv = document.createElement("div");
  pageDiv.className = "page";
  if (i === 1) pageDiv.classList.add("active");
  pageDiv.id = "page" + i;

  pageDiv.innerHTML = `
    <h2>📄 صفحة ${i}</h2>
    <div class="ad-box">
      <div class="banner-ad" id="ad1-${i}"></div>
    </div>
    <div class="ad-box">
      <div class="banner-ad" id="ad2-${i}"></div>
    </div>
    <div class="message" id="message${i}">اضغط على أي إعلان وانتظر 10 ثوانٍ</div>
    <button class="next-btn" id="next${i}" onclick="window.goToPage(${i + 1})">${i === totalPages ? 'إنهاء' : 'التالي'}</button>
    <div class="footer">الصفحة ${i} من ${totalPages}</div>
  `;
  document.getElementById("pages-container").appendChild(pageDiv);

  // Append iframes to the ad containers after the pageDiv is in the DOM
  const ad1Container = pageDiv.querySelector(`#ad1-${i}`);
  if (ad1Container) {
    ad1Container.appendChild(createAdIframe());
  }
  const ad2Container = pageDiv.querySelector(`#ad2-${i}`);
  if (ad2Container) {
    ad2Container.appendChild(createAdIframe());
  }
}

const timersStarted = Array(totalPages + 1).fill(false);

window.startTimer = (pageNumber) => {
  if (timersStarted[pageNumber]) return;
  timersStarted[pageNumber] = true;

  const message = document.getElementById("message" + pageNumber);
  const btn = document.getElementById("next" + pageNumber);

  startCountdown(10, message, () => {
    message.textContent = "✅ يمكنك الضغط على زر التالي الآن";
    btn.style.display = "inline-block";
    // Trigger pop-under ad after the timer completes
    triggerPopUnderAd();
  });
};

window.goToPage = (pageNumber) => {
  // Set the flag to true to indicate programmatic navigation
  isProgrammaticNavigation = true;

  // Trigger pop-under ad when next button is clicked
  triggerPopUnderAd();
  
  // Redirect to the specified URL when next button is clicked
  window.open('https://www.profitableratecpm.com/kk2sreib?key=86a7faa4aa1d66823d4b1941fcadcb6f', '_blank');
  
  // Trigger social bar on page change
  if (typeof window.socialBarTrigger !== 'undefined') {
    window.socialBarTrigger();
  } else {
    // If the function is not available, try re-inserting the script.
    const socialScript = document.createElement('script');
    socialScript.type = 'text/javascript';
    socialScript.src = '//pl27359034.profitableratecpm.com/4f/1e/9c/4f1e9c4d7f09e5c8df4d634c2c6d4fdf.js';
    document.head.appendChild(socialScript);
    socialScript.onload = () => socialScript.remove();
  }
  
  for (let i = 1; i <= totalPages; i++) {
    document.getElementById("page" + i).classList.remove("active");
  }
  if (pageNumber <= totalPages) {
    document.getElementById("page" + pageNumber).classList.add("active");
    window.scrollTo(0, 0);
    lastActivePage = pageNumber; // Update active page when navigating
    
    // Re-trigger social bar after page switch
    setTimeout(() => {
      const socialTrigger = document.getElementById('social-bar-trigger');
      if (socialTrigger) {
        socialTrigger.click();
      }
    }, 1000);
  } else {
    // Show download button instead of alert
    document.body.innerHTML = `
      <div style="text-align: center; padding: 50px; max-width: 500px; margin: 40px auto; background: white; border-radius: 12px; box-shadow: 0 0 10px rgba(0,0,0,0.2);">
        <h2>🎉 انتهيت من جميع الصفحات!</h2>
        <p>يمكنك الآن تحميل الملف</p>
        <a href="https://up-4.net/d/yR3b" target="_blank" style="display: inline-block; padding: 15px 30px; background-color: #007bff; color: white; text-decoration: none; border-radius: 8px; font-size: 18px; font-weight: bold; margin-top: 20px;">📥 تحميل الملف</a>
      </div>
    `;
  }

  // Reset the flag after a short delay to allow the 'blur' event caused by window.open
  // to be processed without triggering the timer.
  setTimeout(() => {
      isProgrammaticNavigation = false;
  }, 500); // 500ms should be sufficient for the blur event and its internal timeout to pass.
};

// Listen for window blur event to detect clicks on cross-origin iframes
// This means if the user leaves the page (e.g., by clicking an ad that opens a new tab)
// and returns, the timer for the active page will start.
window.addEventListener('blur', () => {
  // If the blur event was caused by programmatic navigation (e.g., clicking "Next" button),
  // do NOT start the timer.
  if (isProgrammaticNavigation) {
      return;
  }

  // If the currently active page hasn't had its timer started yet,
  // and it's not a programmatic navigation, assume a click on an ad within an iframe has occurred.
  if (lastActivePage && !timersStarted[lastActivePage]) {
      // Add a small delay to ensure the browser registers the focus change
      // and to avoid accidental triggers from quick tab switching.
      setTimeout(() => {
          window.startTimer(lastActivePage);
      }, 100);
  }
});

// Initialize social bar on page load
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const socialTrigger = document.getElementById('social-bar-trigger');
    if (socialTrigger) {
      socialTrigger.click();
    }
  }, 2000);
});