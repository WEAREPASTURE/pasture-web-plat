exports.id=4174,exports.ids=[4174],exports.modules={78095:(e,a,t)=>{"use strict";t.d(a,{S:()=>b});var r=t(95344),s=t(3729),l=t(20783),i=t.n(l),c=t(22254),d=t(67296),o=t(84328),n=t(3380),h=t(91917),y=t(73714),u=t(14622),x=t(13746),p=t(69224);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let m=(0,p.Z)("Truck",[["path",{d:"M5 18H3c-.6 0-1-.4-1-1V7c0-.6.4-1 1-1h10c.6 0 1 .4 1 1v11",key:"hs4xqm"}],["path",{d:"M14 9h4l4 4v4c0 .6-.4 1-1 1h-2",key:"11fp61"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}],["path",{d:"M15 18H9",key:"1lyqi6"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}]]);var g=t(85674);/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let v=(0,p.Z)("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);function b({children:e,currentPage:a="dashboard"}){let{profile:t,signOut:l}=(0,d.useAuth)(),p=(0,c.useRouter)(),[b,j]=(0,s.useState)(null),[w,k]=(0,s.useState)(!1);if((0,s.useEffect)(()=>{k(!0)},[]),!w)return null;let N=async()=>{await l(),p.push("/auth/login")};return(0,r.jsxs)("div",{className:"min-h-screen bg-gray-50",children:[r.jsx("aside",{className:"fixed left-0 top-0 h-screen w-64 bg-white border-r border-gray-200 overflow-y-auto",children:(0,r.jsxs)("div",{className:"p-6",children:[(0,r.jsxs)(i(),{href:"/trader",className:"flex items-center gap-3 mb-8",children:[(0,r.jsxs)("div",{className:"w-10 h-10 bg-primary rounded-lg flex items-center justify-center relative group",children:[b?r.jsx("img",{src:b,alt:"Trader Logo",className:"w-full h-full object-cover rounded-lg"}):r.jsx(o.Z,{className:"w-6 h-6 text-white"}),(0,r.jsxs)("label",{className:"absolute inset-0 cursor-pointer opacity-0 group-hover:opacity-100 bg-black/50 rounded-lg flex items-center justify-center transition-opacity",children:[r.jsx("input",{type:"file",accept:"image/*",onChange:e=>{let a=e.target.files?.[0];if(a){let e=new FileReader;e.onloadend=()=>{j(e.result)},e.readAsDataURL(a)}},className:"hidden"}),r.jsx(n.Z,{className:"w-4 h-4 text-white"})]})]}),(0,r.jsxs)("div",{className:"flex-1",children:[r.jsx("h2",{className:"text-xl font-bold text-gray-900",children:"Trader Dashboard"}),r.jsx("p",{className:"text-xs text-gray-500",children:"Pasture"})]})]}),(0,r.jsxs)("nav",{className:"space-y-2",children:[r.jsx(f,{href:"/trader",icon:r.jsx(o.Z,{className:"w-5 h-5"}),label:"Dashboard",active:"dashboard"===a}),r.jsx(f,{href:"/trader/products",icon:r.jsx(h.Z,{className:"w-5 h-5"}),label:"Products",active:"products"===a}),r.jsx(f,{href:"/trader/orders",icon:r.jsx(y.Z,{className:"w-5 h-5"}),label:"Orders",active:"orders"===a}),r.jsx(f,{href:"/trader/analytics",icon:r.jsx(u.Z,{className:"w-5 h-5"}),label:"Analytics",active:"analytics"===a}),r.jsx(f,{href:"/trader/customize",icon:r.jsx(x.Z,{className:"w-5 h-5"}),label:"Customize Shop",active:"customize"===a}),r.jsx(f,{href:"/trader/shipping",icon:r.jsx(m,{className:"w-5 h-5"}),label:"Shipping Profiles",active:"shipping"===a}),r.jsx(f,{href:"/trader/account",icon:r.jsx(g.Z,{className:"w-5 h-5"}),label:"Account & Payments",active:"account"===a})]}),r.jsx("div",{className:"absolute bottom-0 left-0 right-0 p-6",children:(0,r.jsxs)("button",{onClick:N,className:"w-full flex items-center gap-3 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md transition-colors",children:[r.jsx(v,{className:"w-5 h-5"}),r.jsx("span",{className:"font-medium",children:"Sign Out"})]})})]})}),r.jsx("div",{className:"pl-64",children:e})]})}function f({href:e,icon:a,label:t,active:s}){return(0,r.jsxs)(i(),{href:e,className:`flex items-center gap-3 px-4 py-2 rounded-md transition-colors ${s?"bg-primary/10 text-primary font-medium":"text-gray-700 hover:bg-gray-100"}`,children:[a,r.jsx("span",{children:t})]})}},7267:(e,a,t)=>{"use strict";t.d(a,{E7:()=>c,Xv:()=>l,co:()=>i});var r=t(87097),s=t(87521);async function l(e){try{if(!s.db)throw Error("Firebase database not available");let a=(0,r.hJ)(s.db,"orders"),t=(0,r.IO)(a,(0,r.ar)("traderId","==",e),(0,r.Xo)("createdAt","desc")),l=await (0,r.PL)(t),i=[];return l.forEach(e=>{i.push({id:e.id,...e.data()})}),i}catch(e){throw console.error("Error getting trader orders:",e),e}}async function i(e){try{if(!s.db)throw Error("Firebase database not available");let a=(0,r.JU)(s.db,"orders",e),t=await (0,r.QT)(a);if(!t.exists())return null;return{id:t.id,...t.data()}}catch(e){throw console.error("Error getting order:",e),e}}async function c(e,a){try{if(!s.db)throw Error("Firebase database not available");let t=(0,r.JU)(s.db,"orders",e);await (0,r.r7)(t,{status:a,updatedAt:new Date().toISOString()})}catch(e){throw console.error("Error updating order status:",e),e}}},69224:(e,a,t)=>{"use strict";t.d(a,{Z:()=>i});var r=t(3729),s={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let l=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().trim(),i=(e,a)=>{let t=(0,r.forwardRef)(({color:t="currentColor",size:i=24,strokeWidth:c=2,absoluteStrokeWidth:d,className:o="",children:n,...h},y)=>(0,r.createElement)("svg",{ref:y,...s,width:i,height:i,stroke:t,strokeWidth:d?24*Number(c)/Number(i):c,className:["lucide",`lucide-${l(e)}`,o].join(" "),...h},[...a.map(([e,a])=>(0,r.createElement)(e,a)),...Array.isArray(n)?n:[n]]));return t.displayName=`${e}`,t}},14622:(e,a,t)=>{"use strict";t.d(a,{Z:()=>r});/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,t(69224).Z)("BarChart",[["line",{x1:"12",x2:"12",y1:"20",y2:"10",key:"1vz5eb"}],["line",{x1:"18",x2:"18",y1:"20",y2:"4",key:"cun8e5"}],["line",{x1:"6",x2:"6",y1:"20",y2:"16",key:"hq0ia6"}]])},85674:(e,a,t)=>{"use strict";t.d(a,{Z:()=>r});/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,t(69224).Z)("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]])},91917:(e,a,t)=>{"use strict";t.d(a,{Z:()=>r});/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,t(69224).Z)("Package",[["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]])},13746:(e,a,t)=>{"use strict";t.d(a,{Z:()=>r});/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,t(69224).Z)("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]])},73714:(e,a,t)=>{"use strict";t.d(a,{Z:()=>r});/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,t(69224).Z)("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]])},84328:(e,a,t)=>{"use strict";t.d(a,{Z:()=>r});/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,t(69224).Z)("Store",[["path",{d:"m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7",key:"ztvudi"}],["path",{d:"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8",key:"1b2hhj"}],["path",{d:"M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4",key:"2ebpfo"}],["path",{d:"M2 7h20",key:"1fcdvo"}],["path",{d:"M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7",key:"jon5kx"}]])},3380:(e,a,t)=>{"use strict";t.d(a,{Z:()=>r});/**
 * @license lucide-react v0.294.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */let r=(0,t(69224).Z)("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]])},22254:(e,a,t)=>{e.exports=t(14767)}};