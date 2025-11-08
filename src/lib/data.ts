import type { Book, Post } from './types';
import { initializeFirebase } from '@/firebase';
import { collection, getDocs, getDoc, doc, addDoc, setDoc, deleteDoc, query, where, limit, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';


// Helper function to create a slug from a title
const createSlug = (title: string) => {
    return title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');
};

const placeholderSvg = `data:image/svg+xml,%3c?xml version='1.0' encoding='UTF-8' standalone='no'?%3e%3c!DOCTYPE svg PUBLIC '-//W3C//DTD SVG 1.1//EN' 'http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd'%3e%3csvg width='100%25' height='100%25' viewBox='0 0 2105 2084' version='1.1' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' xml:space='preserve' xmlns:serif='http://www.serif.com/' style='fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;'%3e%3cg id='logsss.png'%3e%3cpath d='M205.724,602.298c-3.37,-26.812 -3.275,-26.863 -1.298,-337.786c0.047,-7.337 1.479,-10.833 14.326,-10.357c50.291,1.861 1674.515,-2.298 1679.058,2.203c3.771,3.737 2.011,336.316 0.979,350.197c-188.674,95.19 -189.526,96.14 -189.719,99.642c-0.727,13.185 136.352,356.127 148.66,386.918c4.511,11.287 22.793,0.114 41.669,-8.218c0.42,5.449 0.344,5.444 0.345,421.353c0.002,438.766 0.274,439.392 -1.905,441.589c-2.041,2.058 -2.575,1.958 -1116.587,1.939c-571.503,-0.01 -574.9,0.815 -576.605,-5.61c-0.766,-2.887 -0.975,-749.708 -0.024,-846.886c21.544,3.607 25.9,18.473 30.899,4.855c47.394,-129.107 113.712,-337.782 123.099,-367.318c7.941,-24.988 19.309,-30.984 -2.98,-44.24c-141.575,-84.201 -141.267,-84.682 -149.916,-88.281Z' style='fill:%23fcfcfc;fill-opacity:1;'/%3e%3cpath d='M993.544,890.314c-0.001,1.881 4.569,1.43 4.568,3.311c-0.001,1.794 -80.485,45.058 -91.055,51.443c-8.366,5.053 -11.98,7.237 -57.24,107.927c-27.681,61.585 66.99,55.836 117.476,-18.555c17.408,-25.65 20.887,-22.165 64.051,-36.251c18.366,-5.993 30.979,7.83 63.529,26.874c4.5,2.632 37.74,22.08 56.104,33.144c21.489,13.454 21.05,13.207 43.171,26.571c118.06,71.105 120.453,67.207 153.062,97.218c4.107,5.392 8.215,10.784 12.322,16.177c3.876,8.827 12.338,24.426 7.764,45.277c-12.302,56.072 -73.835,31.238 -80.829,29.818c-21.882,-20.501 -23.401,-17.854 -104.291,-68.476c-1.392,-0.871 -21.943,-13.732 -20.348,-2.712c7.657,52.899 76.172,68.946 128.661,116.971c-10.359,22.031 -11.719,31.853 -62.44,38.754c-41.252,-24.171 -107.568,-78.648 -109.682,-64.132c-5.415,37.193 71.478,70.81 96.628,100.398c-8.324,10.182 -26.952,30.932 -67.122,12.513c-86.224,-57.186 -94.285,-58.934 -93.854,-50.422c1.021,20.139 51.833,57.66 81.717,66.964c-24.297,31.233 -57.646,13.658 -79.84,5.36c-2.78,-1.562 -5.561,-3.124 -8.341,-4.685c-0.09,-20.452 3.353,-21.611 -3.779,-29.556c-4.027,-4.486 -4.731,-2.192 -9.926,-4.599c-3.636,-12.185 -5.662,-18.926 -23.127,-26.437l-4.487,-0.994c-14.941,0.142 -23.393,4.628 -20.371,-10.074c6.663,-32.416 -25.023,-60.258 -54.121,-48.859c-13.145,5.15 -21.867,23.913 -24.155,2.631c-2.261,-21.026 -44.813,-57.651 -80.294,-7.43c-2.239,-1.879 -4.479,-3.757 -6.718,-5.636c-13.598,-26.042 -41.311,-33.557 -55.155,-37.676c-59.711,-48.566 -60.684,-46.862 -128.291,-83.279c0.445,-8.542 100.324,-229.747 110.915,-244.481c11.764,0.472 11.156,1.819 21.483,6.661c70.478,31.847 89.021,-33.918 224.016,-43.757Z' style='fill:%236b2e15;'/%3e%3cpath d='M1364.767,861.058c11.98,8.55 42.893,117.791 76.058,211.425c6.59,18.607 7.241,17.939 12.245,37.218c-52.614,20.948 -58.681,14.01 -92.485,59.206c-5.868,7.845 -5.409,7.763 -13.375,13.088c-32.608,-30.01 -35.001,-26.113 -153.062,-97.218c9.537,-18.093 29.071,1.678 69.771,-17.145c0.767,-0.355 37.494,-23.444 0.838,-10.526c-70.515,24.85 -95.884,-7.374 -108.508,-4.457c-2.488,0.575 -2.785,4.982 -5.272,5.557c-18.364,-11.064 -51.605,-30.511 -56.104,-33.144c-32.549,-19.043 -45.163,-32.867 -63.529,-26.874c-43.164,14.086 -46.643,10.601 -64.051,36.251c-50.486,74.39 -145.158,80.139 -117.476,18.555c45.259,-100.691 48.874,-102.874 57.24,-107.927c10.57,-6.385 91.054,-49.648 91.055,-51.443c0.001,-1.881 -4.569,-1.43 -4.568,-3.311c21.969,-0.002 22.885,-11.838 50.479,-20.59c15.895,-5.042 45.251,1.152 108.136,6.481c126.972,10.76 129.978,20.213 212.608,-15.147Z' style='fill:%23f9d0ab;'/%3e%3cpath d='M497.909,768.711c1.934,1.044 2.24,4.06 4.174,5.104c15.781,8.516 15.971,15.483 31.88,6.95c4.057,17.312 10.414,12.224 60.191,37.137c36.998,18.517 48.472,15.928 41.887,38.469c-63.097,116.491 -142.254,268.458 -154.459,291.889c-11.544,17.339 -13.473,16.482 -17.279,37.167c-17.356,20.213 -12.114,23.615 -30.363,43.298c-90.967,-52.816 -93.839,-50.837 -95.574,-59.683c-1.46,-7.443 79.028,-235.871 124.127,-378.757c0.776,-2.458 9.079,-28.767 14.544,-28.752c1.451,0.004 19.216,6.566 20.872,7.177Z' style='fill:%23308736;'/%3e%3cpath d='M1484.145,802.308c-4.349,-18.34 7.022,-14.783 101.003,-50.943c15.99,-6.152 22.782,-13.812 31.157,8.391c73.85,195.776 149.788,376.558 142.441,382.157c-1.915,1.46 -109.59,52.551 -115.005,51.884c-5.858,-0.721 -11.823,-24.486 -33.595,-74.849c-57.359,-143.633 -56.219,-143.566 -113.876,-287.024c-4.292,-10.68 -11.146,-27.251 -12.125,-29.617Z' style='fill:%2335387c;'/%3e%3cpath d='M464.302,1185.428c75.383,525.733 765.606,689.481 1077.633,248.678c70.344,-99.375 91.368,-215.041 92.916,-215.925c6.066,-3.464 11.578,-1.076 20.643,-5.394c15.29,-7.284 13.825,0.725 13.627,1.807c-94.385,515.973 -767.093,688.125 -1102.862,281.942c-112.475,-136.062 -119.424,-247.483 -132.32,-267.81c18.249,-19.684 13.006,-23.085 30.363,-43.298Z' style='fill:%23343b4e;'/%3e%3cpath d='M1898.789,606.555c1.804,38.225 1.727,38.123 0.609,478.343c-18.875,8.332 -37.157,19.505 -41.669,8.218c-12.308,-30.791 -149.386,-373.733 -148.66,-386.918c0.193,-3.503 1.045,-4.452 189.719,-99.642Z' style='fill:%23c81631;'/%3e%3cpath d='M205.724,602.298c8.649,3.599 8.341,4.08 149.916,88.281c22.289,13.256 10.921,19.253 2.98,44.24c-9.387,29.536 -75.704,238.21 -123.099,367.318c-4.999,13.618 -9.355,-1.247 -30.899,-4.855c0.505,-364.868 -1.021,-461.398 1.102,-494.984Z' style='fill:%23308836;'/%3e%3cpath d='M497.909,768.711c8.908,-6.923 180.721,-323.168 570.873,-313.837c336.681,8.052 508.565,270.005 506.924,276.416c-0.706,2.76 -23.509,23.561 -38.382,2.673c-243.203,-341.563 -783.598,-325.573 -1003.362,46.801c-15.908,8.533 -16.099,1.566 -31.88,-6.95c-1.934,-1.044 -2.24,-4.06 -4.174,-5.104Z' style='fill:%23333a4c;'/%3e%3cpath d='M654.13,868.07c97.306,38.995 95.376,50.573 93.915,59.339c-10.591,14.734 -110.47,235.938 -110.915,244.481c-12.185,14.516 -14.427,40.242 -27.039,35.397c-43.479,-16.702 -76.984,-36.784 -83.346,-40.597c45.003,-114.098 106.145,-239.921 127.385,-298.621Z' style='fill:%23e5e4e4;'/%3e%3cpath d='M827.296,1298.481c35.481,-50.221 78.033,-13.596 80.294,7.43c2.288,21.282 11.01,2.519 24.155,-2.631c29.098,-11.399 60.784,16.444 54.121,48.859c-3.022,14.702 5.431,10.216 20.371,10.074l4.487,0.994c-24.286,14.82 -18.909,26.381 -42.429,77.25c-7.803,-7.691 -7.149,-7.862 -12.003,-17.564c-5.328,-0.716 -60.554,13.16 -71.486,-24.736c-3.199,-11.09 -1.072,-16.892 -12.228,-13.898c-51.506,13.827 -65.582,-28.335 -61.18,-44.519c1.565,-5.752 0.421,-5.31 -1.114,-11.439c0.483,-0.368 7.005,1.797 17.011,-29.821Z' style='fill:%23f8cfaa;'/%3e%3cpath d='M636.041,856.371c10.485,4.406 10.431,3.875 18.089,11.699c-21.24,58.7 -82.382,184.523 -127.385,298.621c-24.684,-3.354 -22.604,-7.988 -45.164,-18.431c12.205,-23.431 91.362,-175.398 154.459,-291.889Z' style='fill:%23b3b3b4;'/%3e%3cpath d='M1484.145,802.308c0.979,2.366 7.833,18.937 12.125,29.617c57.658,143.458 56.517,143.391 113.876,287.024c-26.482,9.842 -25.792,13.394 -40.768,11.12c-16.199,-55.734 -100.78,-306.917 -103.117,-314.49c8.125,-8.011 9.506,-5.489 17.884,-13.271Z' style='fill:%23b1b1b3;'/%3e%3cpath d='M1286.467,1273.266c6.677,22.385 6.34,22.388 4.022,45.784c-52.489,-48.025 -121.004,-64.072 -128.661,-116.971c-1.595,-11.02 18.956,1.841 20.348,2.712c80.89,50.621 82.408,47.974 104.291,68.476Z' style='fill:%2356210c;'/%3e%3cpath d='M765.422,1255.169c13.845,4.119 41.557,11.634 55.155,37.676c-13.468,16.054 -18.382,15.694 -14.003,36.451c-81.254,9.213 -78.191,-53.466 -41.152,-74.128Z' style='fill:%23fad1ad;'/%3e%3cpath d='M1228.049,1357.804c-5.283,22.18 -11.564,33.566 -13.053,36.266c-25.15,-29.588 -102.044,-63.205 -96.628,-100.398c2.114,-14.516 68.43,39.962 109.682,64.132Z' style='fill:%2356210c;'/%3e%3cpath d='M1010.724,1363.208c17.465,7.511 19.491,14.251 23.127,26.437c-0.194,1.946 0.373,1.632 -1.215,24.416c-6.39,14.67 -16.161,16.357 -9.287,35.019c-30.586,9.966 -47.234,-3.52 -55.053,-8.622c23.519,-50.869 18.143,-62.43 42.429,-77.25Z' style='fill:%23f9d1ac;'/%3e%3cpath d='M1316.242,1789.578c-3.427,-47.031 -31.534,5.273 -32.81,-7.647c-13.656,-25.413 -7.721,-27.502 -36.456,-25.307c-16.029,1.224 -7.87,65.364 -3.849,67.014c21.233,8.715 12.323,-25.936 14.005,-27.25c10.034,-7.837 13.778,49.505 28.442,15.932c0.492,-1.126 13.251,-30.339 12.352,-9.119c-0.771,18.2 -0.373,29.184 14.985,19.721c3.333,-2.053 3.331,-44.738 3.331,-48.638Z' style='fill:%23040405;'/%3e%3cpath d='M952.082,1771.961c3.722,0.182 50.845,2.488 32.254,33.603c-12.87,21.54 9.682,26.212 0.673,33.304c-11.971,9.425 -29.345,-22.168 -29.456,-22.204c-14.087,-4.647 2.185,22.152 -15.96,23.111c-11.198,0.592 -16.228,-8.859 -10.884,-61.977c0.981,-9.746 5.621,-4.775 23.373,-5.837Z' style='fill:%23040404;'/%3e%3cpath d='M1539.488,1839.345c-1.397,0.037 -14.558,0.389 -17.121,-3.455c-2.676,-4.013 -6.566,-18.411 -12.28,-19.295c-13.47,-2.083 2.078,23.186 -16.334,23.296c-14.495,0.086 -11.832,-30.04 -10.835,-58.533c0.713,-20.37 75.85,-12.306 56.239,24.592c-8.372,15.753 5.591,16.895 0.33,33.396Z' style='fill:%23060606;'/%3e%3cpath d='M1108.563,1785.44c0.625,-13.018 2.085,-16.524 14.556,-13.265c8.688,2.27 8.241,65.029 -0.295,67.057c-18.351,4.361 -36.56,-30.879 -38.068,-31.82c-14.442,-9.007 7.608,32.889 -16.004,32.091c-12.956,-0.438 -8.809,-42.753 -8.516,-58.264c0.058,-3.08 8.401,-23.28 35.804,14.159c20.496,28.003 12.572,-6.793 12.523,-9.959Z' style='fill:%23020202;'/%3e%3cpath d='M720.964,1834.954c-0.755,1.487 -1.511,2.975 -2.266,4.462c-9.411,-0.697 -10.937,3.036 -16.453,-4.126c-2.07,-2.688 -6.692,-18.637 -12.822,-18.975c-12.43,-0.686 2.322,23.73 -16.509,23.392c-14.218,-0.256 -10.213,-36.725 -9.812,-58.587c0.327,-17.844 67.716,-15.458 57.772,20.112c-2.47,8.836 -8.214,8.772 0.09,33.723Z' style='fill:%23040404;'/%3e%3cpath d='M418.742,1771.612c19.612,5.409 15.818,10.754 32.738,31.541c14.429,17.727 -5.444,-39.721 21.682,-30.929c4.37,1.417 22.027,117.137 -35.23,39.778c-16.284,-22.001 1.772,27.822 -19.181,27.504c-13.636,-0.207 -9.662,-35.54 -9.425,-58.314c0.113,-10.9 8.342,-9.248 9.416,-9.58Z' style='fill:%23030303;'/%3e%3cpath d='M1243.781,1812.676c-13.144,2.435 -12.733,4.762 -14.263,18.423c-0.093,0.835 -0.778,6.952 -6.676,8.1c-5.038,0.981 -22.915,3.783 -13.57,-62.704c0.775,-5.511 14.473,-5.393 17.322,-2.883c8.311,7.324 -4.35,23.902 21.223,22.544c15.197,-0.807 4.032,-22.442 16.648,-24.174c13.943,-1.914 14.211,9.204 13.174,59.333c-0.197,9.533 -14.215,8.813 -16.736,7.21c-12.068,-7.671 3.895,-23.961 -17.122,-25.851Z' style='fill:%23070707;'/%3e%3cpath d='M797.97,1771.78c17.722,4.878 38.094,65.768 29.117,67.816c-17.281,3.942 -25.504,-24.406 -46.16,-4.457c-1.216,1.174 -28.714,20.943 -14.323,-15.533c10.631,-26.946 14.129,-46.397 31.366,-47.825Z' style='fill:%23050505;'/%3e%3cpath d='M556.219,1771.944c11.509,1.269 11.481,1.051 12.429,1.37c20.164,6.792 12.752,22.777 -0.513,17.876c-24.573,-9.079 -31.153,15.875 -22.54,25.936c16.023,18.716 27.367,-12.971 28.464,-13.202c20.409,-4.31 16.173,6.505 15.882,27.384c-0.061,4.369 -1.478,5.078 -25.406,7.876c-44.8,5.238 -68.463,-55.673 -8.316,-67.24Z' style='fill:%23040405;'/%3e%3cpath d='M1403.052,1838.153c0.359,-5.35 15.292,-65.831 32.334,-66.309c18.255,-0.512 42.865,67.298 29.237,68.081c-11.847,0.68 -14.205,-7.358 -16.665,-8.733c-21.272,-11.888 -21.264,12.05 -44.906,6.961Z' style='fill:%23040404;'/%3e%3cpath d='M1610.528,1772.709c1.367,26.743 -16.523,25.813 -11.422,37.246c6.688,14.987 13.06,13.166 11.281,29.552c-34.785,0.743 -24.255,-35.147 -37.509,-24.968c-6.486,4.981 10.845,30.445 -19.777,23.164c-0.656,-5.219 -10.76,-85.619 15.099,-63.988c3.013,2.52 3.529,38.302 16.087,19.146c8.859,-13.513 5.015,-21.63 26.24,-20.152Z' style='fill:%23030303;'/%3e%3cpath d='M1623.743,1774.182c24.338,-7.136 24.67,-7.881 48.201,0.304c-0.061,3.344 -0.122,6.688 -0.183,10.032c-8.607,6.315 -17.971,1.602 -24.616,3.556c-20.042,5.894 3.404,6.804 23.806,10.458c1.46,21.275 -13.447,10.896 -23.955,14.456c-21.965,7.441 25.644,11.558 26.56,13.774c1.551,3.751 5.687,25.725 -49.555,10.914c-3.71,-28.457 -1.442,-28.214 -0.258,-63.494Z' style='fill:%23010102;'/%3e%3cpath d='M631.245,1771.849c13.988,1.093 15.247,-1.282 18.565,4.119c9.29,15.126 -24.991,9.874 -27.242,13.35c-9.569,14.78 11.127,-2.041 25.13,8.768c15.016,11.591 -24.518,15.505 -25.12,16.267c-7.631,9.64 27.368,9.272 28.753,13.088c5.975,16.461 -28.405,12.436 -40.914,12.159c-12.23,-0.271 -9.875,-26.865 -10.018,-58.481c-0.068,-14.873 7.704,-7.679 30.848,-9.27Z' style='fill:%23020203;'/%3e%3cpath d='M1035.413,1771.922c10.826,1.865 11.026,1.338 11.692,2.015c13.239,13.447 -26.216,14.153 -27.179,16.277c-4.306,9.501 24.647,6.305 26.542,8.528c11.886,13.946 -23.85,12.635 -26.44,16.498c-8.78,13.092 33.009,0.848 30.079,18.994c-1.063,6.586 -40.313,5.364 -43.844,5.254c-8.969,-0.279 -6.708,-10.375 -7.285,-58.177c-0.21,-17.396 9.335,-8.263 36.435,-9.389Z' style='fill:%23030303;'/%3e%3cpath d='M1172.879,1771.953c1.954,0.235 19.885,2.391 23.632,6.855c0.977,1.164 13.351,19.969 -15.36,11.163c-9.995,-3.066 -22.236,3.232 -21.862,16.311c0.707,24.671 32.158,11.479 34.448,12.492c23.028,10.184 -30.095,36.373 -48.637,7.325c-27.438,-42.983 23.006,-53.182 27.778,-54.147Z' style='fill:%23030303;'/%3e%3cpath d='M889.582,1771.962c24.728,0.785 26.139,-1.008 27.476,2.818c6.644,19.019 -25.069,10.526 -27.921,14.405c-8.629,11.735 24.448,4.751 26.335,12.649c3.71,15.529 -6.033,9.519 -22.186,11.3c-10.104,1.114 1.639,26.246 -16.203,26.292c-13.214,0.034 -11.757,-19.873 -10.787,-58.104c0.394,-15.517 8.134,-8.049 23.286,-9.36Z' style='fill:%23060607;'/%3e%3cpath d='M1147.874,1406.583c-9.813,4.677 -7.71,6.622 -12.137,16.543c-29.884,-9.304 -80.696,-46.825 -81.717,-66.964c-0.432,-8.512 7.63,-6.764 93.854,50.422Z' style='fill:%2358220c;'/%3e%3cpath d='M1453.071,1109.701c11.068,33.401 -27.063,9.562 -65.16,53.475c-8.429,9.716 -19.409,19.942 -28.378,34.995c-4.107,-5.392 -8.215,-10.784 -12.322,-16.177c7.965,-5.325 7.507,-5.242 13.375,-13.088c33.804,-45.196 39.871,-38.257 92.485,-59.206Z' style='fill:%23e0b895;'/%3e%3cpath d='M1681.886,1774.004c56.188,-14.14 51.646,8.05 49.866,11.741c-2.42,5.021 -15.184,0.346 -15.708,12.255c-1.263,28.675 11.9,44.143 -13.893,41.257c-9.29,-1.039 -1.683,-47.515 -12.462,-50.081c-0.609,-0.145 -0.57,-0.105 -7.701,-1.412c-0.034,-4.587 -0.068,-9.174 -0.102,-13.761Z' style='fill:%23030303;'/%3e%3cpath d='M1150.978,1058.206c2.488,-0.575 2.785,-4.982 5.272,-5.557c12.624,-2.917 37.994,29.308 108.508,4.457c36.656,-12.918 -0.072,10.171 -0.838,10.526c-40.7,18.823 -60.234,-0.948 -69.771,17.145c-22.121,-13.364 -21.682,-13.117 -43.171,-26.571Z' style='fill:%23e6bb98;'/%3e%3cpath d='M502.184,1771.738c15.201,6.099 7.37,11.378 7.486,34.523c0.125,24.872 7.441,41.274 -15.68,32.661c-10.573,-3.939 -4.099,-8.018 -3.541,-41c0.292,-17.26 -5.514,-24.08 11.735,-26.185Z' style='fill:%23050505;'/%3e%3cpath d='M751.982,1785.414c-0.169,10.004 4.918,55.517 -12.373,53.917c-12.245,-1.133 -6.269,-20.8 -7.919,-58.058c-0.397,-8.961 19.089,-21.117 20.293,4.14Z' style='fill:%23040404;'/%3e%3cpath d='M1610.528,1772.709c6.831,-0.489 6.234,1.667 13.215,1.472c-1.185,35.28 -3.453,35.037 0.258,63.494c-3.166,0.233 -2.005,2.466 -5.342,2.712c-0.664,0.049 -0.613,-0.065 -8.271,-0.881c1.779,-16.386 -4.594,-14.565 -11.281,-29.552c-5.102,-11.433 12.788,-10.503 11.422,-37.246Z' style='fill:%23ededed;'/%3e%3cpath d='M596.898,1144.899c23.554,33.812 -30.329,40.118 -27.85,11.373c2.095,-24.285 25.699,-12.452 27.85,-11.373Z' style='fill:%23949496;'/%3e%3cpath d='M1514.699,1099.554c2.354,0.319 25.323,3.43 17.693,23.84c-10.445,27.938 -56.057,-11.256 -17.693,-23.84Z' style='fill:%239d9fa0;'/%3e%3cpath d='M1032.636,1414.06c4.974,3.247 9.947,6.493 14.921,9.74c2.78,1.562 5.561,3.124 8.341,4.685c-15.213,12.19 -15.668,10.867 -32.549,20.594c-6.874,-18.663 2.897,-20.349 9.287,-35.019Z' style='fill:%23d9b892;'/%3e%3cpath d='M1033.851,1389.645c5.195,2.407 5.9,0.114 9.926,4.599c7.132,7.945 3.689,9.104 3.779,29.556c-4.974,-3.247 -9.947,-6.493 -14.921,-9.74c1.588,-22.783 1.022,-22.47 1.215,-24.416Z' style='fill:%2356230d;'/%3e%3cpath d='M820.577,1292.845c2.239,1.879 4.479,3.757 6.718,5.636c-10.006,31.618 -16.528,29.453 -17.011,29.821l-3.711,0.994c-4.379,-20.758 0.535,-20.398 14.003,-36.451Z' style='fill:%23dfb48f;'/%3e%3cpath d='M1671.761,1784.518l5.274,4.205c-2.028,3.27 -4.056,6.539 -6.084,9.809c-20.402,-3.654 -43.848,-4.564 -23.806,-10.458c6.645,-1.954 16.009,2.758 24.616,-3.556Z' style='fill:%23b3b2b5;'/%3e%3cpath d='M923.002,1193.854c-5.88,-10.31 5.976,-33.466 12.205,-12.503c1.081,3.637 5.342,2.148 4.087,8.155c-0.676,3.236 -1.713,1.934 -16.293,4.348Z' style='fill:%23703117;'/%3e%3c/g%3e%3c/svg%3e`;

// --- Book Functions ---

export async function getBooks(): Promise<Book[]> {
  const { firestore } = initializeFirebase();
  const booksCol = collection(firestore, 'books');
  return getDocs(booksCol)
    .then(bookSnapshot => bookSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Book)))
    .catch(e => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: booksCol.path,
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
      // re-throw the original error after emitting the detailed one
      throw e;
    });
}

export async function getBookBySlug(slug: string): Promise<Book | undefined> {
  const { firestore } = initializeFirebase();
  const booksCol = collection(firestore, 'books');
  const q = query(booksCol, where("slug", "==", slug), limit(1));
  return getDocs(q)
    .then(bookSnapshot => {
      if (bookSnapshot.empty) {
        return undefined;
      }
      const bookDoc = bookSnapshot.docs[0];
      return { id: bookDoc.id, ...bookDoc.data() } as Book;
    })
    .catch(e => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: booksCol.path,
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
      throw e;
    });
}

export function addBook(bookData: Omit<Book, 'id' | 'slug' | 'imageHint'>) {
  const { firestore } = initializeFirebase();
  const slug = createSlug(bookData.title);
  const newBook: Omit<Book, 'id'> = {
    ...bookData,
    slug,
    imageUrl: bookData.imageUrl || placeholderSvg,
    imageHint: 'book cover',
  }
  const booksCollection = collection(firestore, 'books');
  
  return addDoc(booksCollection, newBook)
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: booksCollection.path,
          operation: 'create',
          requestResourceData: newBook,
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}

export function editBook(bookData: Book) {
  const { firestore } = initializeFirebase();
  const bookRef = doc(firestore, 'books', bookData.id);
  const { id, ...dataToSave } = bookData;
  const slug = createSlug(dataToSave.title);
  const finalData = { ...dataToSave, slug };
  
  return setDoc(bookRef, finalData, { merge: true })
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: bookRef.path,
          operation: 'update',
          requestResourceData: finalData,
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}

export function deleteBook(id: string) {
  const { firestore } = initializeFirebase();
  const bookRef = doc(firestore, 'books', id);
  return deleteDoc(bookRef)
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: bookRef.path,
          operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}


// --- Blog Post Functions ---

export async function getBlogPosts(): Promise<Post[]> {
  const { firestore } = initializeFirebase();
  const postsCol = collection(firestore, 'posts');
  return getDocs(postsCol)
    .then(postSnapshot => {
      const postList = postSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
      postList.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      return postList;
    })
    .catch(e => {
       if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: postsCol.path,
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
      throw e;
    });
}

export async function getPostBySlug(slug: string): Promise<Post | undefined> {
  const { firestore } = initializeFirebase();
  const postsCol = collection(firestore, 'posts');
  const q = query(postsCol, where("slug", "==", slug), limit(1));
  return getDocs(q)
    .then(postSnapshot => {
      if (postSnapshot.empty) {
          return undefined;
      }
      const postDoc = postSnapshot.docs[0];
      return { id: postDoc.id, ...postDoc.data() } as Post;
    })
    .catch(e => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: postsCol.path,
          operation: 'list',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
      throw e;
    });
}


export function addPost(postData: Omit<Post, 'id' | 'slug' | 'imageHint' | 'date'>) {
  const { firestore } = initializeFirebase();
  const slug = createSlug(postData.title);
  const newPost: Omit<Post, 'id'> = {
    ...postData,
    slug,
    imageUrl: postData.imageUrl || placeholderSvg,
    imageHint: 'blog post',
    date: new Date().toISOString(),
  }
  const postsCollection = collection(firestore, 'posts');
  return addDoc(postsCollection, newPost)
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: postsCollection.path,
          operation: 'create',
          requestResourceData: newPost,
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}

export function editPost(postData: Post) {
  const { firestore } = initializeFirebase();
  const postRef = doc(firestore, 'posts', postData.id);
  const { id, ...dataToSave } = postData;
  const slug = createSlug(dataToSave.title);
  const finalData = { ...dataToSave, slug };
  return setDoc(postRef, finalData, { merge: true })
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: postRef.path,
          operation: 'update',
          requestResourceData: finalData,
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}

export function deletePost(id: string) {
  const { firestore } = initializeFirebase();
  const postRef = doc(firestore, 'posts', id);
  return deleteDoc(postRef)
    .catch((e: any) => {
      if (e.code === 'permission-denied') {
        const permissionError = new FirestorePermissionError({
          path: postRef.path,
          operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
      }
       throw e;
    });
}

// --- Settings Functions ---

const DEFAULT_EMAIL = 'davidogunkoya80@gmail.com';

export async function getRecipientEmails(): Promise<string[]> {
    const { firestore } = initializeFirebase();
    const settingsRef = doc(firestore, 'settings', 'contact');
    try {
        const docSnap = await getDoc(settingsRef);
        if (docSnap.exists()) {
            const data = docSnap.data();
            // Ensure it returns an array, even if it's empty
            const emails = data.recipientEmails && Array.isArray(data.recipientEmails) ? data.recipientEmails : [];
            if (emails.length === 0) {
                // If the array is empty, re-initialize with the default.
                // This handles cases where the array might have been emptied erroneously.
                await setDoc(settingsRef, { recipientEmails: [DEFAULT_EMAIL] }, { merge: true });
                return [DEFAULT_EMAIL];
            }
            return emails;
        }
        // If the document doesn't exist, create it with the default
        await setDoc(settingsRef, { recipientEmails: [DEFAULT_EMAIL] });
        return [DEFAULT_EMAIL];
    } catch (e: any) {
        if (e.code === 'permission-denied') {
            const permissionError = new FirestorePermissionError({
                path: settingsRef.path,
                operation: 'get',
            });
            errorEmitter.emit('permission-error', permissionError);
            // Fallback to default if we can't read, so contact form can still work.
            return [DEFAULT_EMAIL];
        }
        console.error("Could not fetch recipient emails:", e);
        // Fallback for other errors
        return [DEFAULT_EMAIL];
    }
}

export async function addRecipientEmail(email: string) {
    const { firestore } = initializeFirebase();
    const settingsRef = doc(firestore, 'settings', 'contact');
    
    return updateDoc(settingsRef, {
        recipientEmails: arrayUnion(email)
    }).catch(async (e: any) => {
        if (e.code === 'not-found') {
             // If the document doesn't exist, create it.
            await setDoc(settingsRef, { recipientEmails: [email] });
        } else if (e.code === 'permission-denied') {
            const permissionError = new FirestorePermissionError({
                path: settingsRef.path,
                operation: 'update',
                requestResourceData: { recipientEmails: `add ${email}` },
            });
            errorEmitter.emit('permission-error', permissionError);
            throw e;
        } else {
            throw e;
        }
    });
}

export async function removeRecipientEmail(email: string) {
    const { firestore } = initializeFirebase();
    const settingsRef = doc(firestore, 'settings', 'contact');
    
    return updateDoc(settingsRef, {
        recipientEmails: arrayRemove(email)
    }).catch((e: any) => {
        if (e.code === 'permission-denied') {
            const permissionError = new FirestorePermissionError({
                path: settingsRef.path,
                operation: 'update',
                requestResourceData: { recipientEmails: `remove ${email}` },
            });
            errorEmitter.emit('permission-error', permissionError);
        }
        throw e;
    });
}
