// Tawk.to Live Chat Support Feature
// For customers only - to be implemented later
// 
// Instructions: Add this script to the <head> section of your layout or specific pages
// where you want live chat support to appear

<!--Start of Tawk.to Script-->
<script type="text/javascript">
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/68fb7f65b926d8194d3ece47/1j8b6j9pq';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();
</script>
<!--End of Tawk.to Script-->

// Alternative implementation for Next.js:
// You can also add this to your layout.tsx file in the <head> section:
// 
// <Script
//   id="tawk-to"
//   strategy="afterInteractive"
//   dangerouslySetInnerHTML={{
//     __html: `
//       var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
//       (function(){
//       var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
//       s1.async=true;
//       s1.src='https://embed.tawk.to/68fb7f65b926d8194d3ece47/1j8b6j9pq';
//       s1.charset='UTF-8';
//       s1.setAttribute('crossorigin','*');
//       s0.parentNode.insertBefore(s1,s0);
//       })();
//     `
//   }}
// />



