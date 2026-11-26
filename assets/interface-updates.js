import {mountStampVisibility} from './stamp-visibility.js?v=jubail-ipad-20261103';
mountStampVisibility(document.getElementById('stamp-visibility'),document.getElementById('mapViewport'));
function localizePanel(){
 const ar=document.documentElement.lang==='ar';
 document.getElementById('tabletFiltersClose').setAttribute('aria-label',ar?'إغلاق البحث والتصفية':'Close search and filters');
 document.getElementById('btnMobileSidebarToggle').setAttribute('aria-label',ar?'فتح البحث والتصفية':'Open search and filters');
 document.getElementById('search-panel').setAttribute('aria-label',ar?'البحث والتصفية':'Search and filters');
}
new MutationObserver(localizePanel).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});localizePanel();
