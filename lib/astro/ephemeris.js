// Pure-JS ephemeris (no dependencies). Sun/planets: P. Schlyter's elements with
// perturbations; Moon with main periodic terms. Accuracy ~0.02-0.1 deg (fine for
// rasi / nakshatra / pada / lagna). Ayanamsa: Lahiri. Rahu/Ketu: mean node.
const R = Math.PI / 180;
export const norm = (x) => { x %= 360; return x < 0 ? x + 360 : x; };
const sin = (d) => Math.sin(d * R);
const cos = (d) => Math.cos(d * R);

export function jdFromParts(y, m, d, hUT) {
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + hUT / 24 + B - 1524.5;
}
export const jdFromMs = (ms) => ms / 86400000 + 2440587.5;
export const msFromJd = (jd) => (jd - 2440587.5) * 86400000;

function kepler(Mdeg, e) {
  const M = Mdeg * R;
  let E = M + e * Math.sin(M) * (1 + e * Math.cos(M));
  for (let i = 0; i < 12; i++) {
    const dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= dE;
    if (Math.abs(dE) < 1e-10) break;
  }
  return E;
}
function rect(el) {
  const E = kepler(el.M, el.e);
  const xv = el.a * (Math.cos(E) - el.e), yv = el.a * Math.sqrt(1 - el.e * el.e) * Math.sin(E);
  const v = Math.atan2(yv, xv) / R, r = Math.hypot(xv, yv);
  const N = el.N * R, i = el.i * R, vw = (v + el.w) * R;
  return {
    x: r * (Math.cos(N) * Math.cos(vw) - Math.sin(N) * Math.sin(vw) * Math.cos(i)),
    y: r * (Math.sin(N) * Math.cos(vw) + Math.cos(N) * Math.sin(vw) * Math.cos(i)),
    z: r * Math.sin(vw) * Math.sin(i), r,
  };
}
const EL = {
  sun: (d) => ({ N: 0, i: 0, w: 282.9404 + 4.70935e-5 * d, a: 1, e: 0.016709 - 1.151e-9 * d, M: 356.047 + 0.9856002585 * d }),
  moon: (d) => ({ N: 125.1228 - 0.0529538083 * d, i: 5.1454, w: 318.0634 + 0.1643573223 * d, a: 60.2666, e: 0.0549, M: 115.3654 + 13.0649929509 * d }),
  mercury: (d) => ({ N: 48.3313 + 3.24587e-5 * d, i: 7.0047 + 5e-8 * d, w: 29.1241 + 1.01444e-5 * d, a: 0.387098, e: 0.205635 + 5.59e-10 * d, M: 168.6562 + 4.0923344368 * d }),
  venus: (d) => ({ N: 76.6799 + 2.4659e-5 * d, i: 3.3946 + 2.75e-8 * d, w: 54.891 + 1.38374e-5 * d, a: 0.72333, e: 0.006773 - 1.302e-9 * d, M: 48.0052 + 1.6021302244 * d }),
  mars: (d) => ({ N: 49.5574 + 2.11081e-5 * d, i: 1.8497 - 1.78e-8 * d, w: 286.5016 + 2.92961e-5 * d, a: 1.523688, e: 0.093405 + 2.516e-9 * d, M: 18.6021 + 0.5240207766 * d }),
  jupiter: (d) => ({ N: 100.4542 + 2.76854e-5 * d, i: 1.303 - 1.557e-7 * d, w: 273.8777 + 1.64505e-5 * d, a: 5.20256, e: 0.048498 + 4.469e-9 * d, M: 19.895 + 0.0830853001 * d }),
  saturn: (d) => ({ N: 113.6634 + 2.3898e-5 * d, i: 2.4886 - 1.081e-7 * d, w: 339.3939 + 2.97661e-5 * d, a: 9.55475, e: 0.055546 - 9.499e-9 * d, M: 316.967 + 0.0334442282 * d }),
};

// tropical geocentric longitudes: [Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu]
export function tropical(jd) {
  const d = jd - 2451543.5;
  const S = EL.sun(d), sr = rect(S);
  const sunLon = norm(Math.atan2(sr.y, sr.x) / R);
  const Mo = EL.moon(d), mr = rect(Mo);
  let moon = norm(Math.atan2(mr.y, mr.x) / R);
  const Ms = S.M, Mm = Mo.M, Ls = Ms + S.w, Lm = Mm + Mo.w + Mo.N, D = Lm - Ls, F = Lm - Mo.N;
  moon += -1.274 * sin(Mm - 2 * D) + 0.658 * sin(2 * D) - 0.186 * sin(Ms) - 0.059 * sin(2 * Mm - 2 * D)
    - 0.057 * sin(Mm - 2 * D + Ms) + 0.053 * sin(Mm + 2 * D) + 0.046 * sin(2 * D - Ms) + 0.041 * sin(Mm - Ms)
    - 0.035 * sin(D) - 0.031 * sin(Mm + Ms) - 0.015 * sin(2 * F - 2 * D) + 0.011 * sin(Mm - 4 * D);
  moon = norm(moon);
  const Mj = EL.jupiter(d).M, Msa = EL.saturn(d).M;
  const geo = (name) => {
    const el = EL[name](d), p = rect(el);
    let lon = Math.atan2(p.y, p.x) / R, lat = Math.atan2(p.z, Math.hypot(p.x, p.y)) / R;
    if (name === 'jupiter') {
      lon += -0.332 * sin(2 * Mj - 5 * Msa - 67.6) - 0.056 * sin(2 * Mj - 2 * Msa + 21) + 0.042 * sin(3 * Mj - 5 * Msa + 21)
        - 0.036 * sin(Mj - 2 * Msa) + 0.022 * cos(Mj - Msa) + 0.023 * sin(2 * Mj - 3 * Msa + 52) - 0.016 * sin(Mj - 5 * Msa - 69);
    } else if (name === 'saturn') {
      lon += 0.812 * sin(2 * Mj - 5 * Msa - 67.6) - 0.229 * cos(2 * Mj - 4 * Msa - 2) + 0.119 * sin(Mj - 2 * Msa - 3)
        + 0.046 * sin(2 * Mj - 6 * Msa - 69) + 0.014 * sin(Mj - 3 * Msa + 32);
      lat += -0.02 * cos(2 * Mj - 4 * Msa - 2) + 0.018 * sin(2 * Mj - 6 * Msa - 49);
    }
    const xh = p.r * cos(lat) * cos(lon), yh = p.r * cos(lat) * sin(lon), zh = p.r * sin(lat);
    return norm(Math.atan2(yh + sr.y, xh + sr.x) / R);
  };
  const rahu = norm(Mo.N);
  return [sunLon, moon, geo('mars'), geo('mercury'), geo('jupiter'), geo('venus'), geo('saturn'), rahu];
}

export function ayanamsa(jd) {
  const T = (jd - 2451545) / 36525;
  return 23.85306 + (5028.796195 * T + 1.1054348 * T * T) / 3600;
}

// sidereal longitudes for 9 grahas [Su,Mo,Ma,Me,Ju,Ve,Sa,Ra,Ke] + retro flags
export function siderealPositions(jd) {
  const ay = ayanamsa(jd), t = tropical(jd);
  const lon = t.map((x) => norm(x - ay));
  lon.push(norm(lon[7] + 180));
  const a = tropical(jd - 0.5), b = tropical(jd + 0.5);
  const retro = lon.map((_, i) => {
    if (i === 7 || i === 8) return true;
    if (i === 0 || i === 1) return false;
    const dd = ((b[i] - a[i] + 540) % 360) - 180;
    return dd < 0;
  });
  return { lon, retro, ayanamsa: ay };
}
export const sidLon = (jd, i) => siderealPositions(jd).lon[i];

export function ascendant(jd, lat, lonE) {
  const T = (jd - 2451545) / 36525;
  const gmst = norm(280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * T * T - (T * T * T) / 38710000);
  const ramc = norm(gmst + lonE), eps = 23.439291 - 0.0130042 * T;
  return norm(Math.atan2(cos(ramc), -(sin(ramc) * cos(eps) + Math.tan(lat * R) * sin(eps))) / R);
}

// sunrise & sunset in local hours (null for polar)
export function sunTimes(y, m, d, lat, lonE, tz) {
  const jd = jdFromParts(y, m, d, 12 - tz - lonE / 15 + tz) ; // ~local solar noon in UT
  const T = (jd - 2451545) / 36525;
  const lam = tropical(jd)[0], eps = 23.439291 - 0.0130042 * T;
  const dec = Math.asin(sin(eps) * sin(lam)) / R;
  const ra = norm(Math.atan2(cos(eps) * sin(lam), cos(lam)) / R);
  const L0 = norm(280.46646 + 36000.76983 * T);
  let eot = L0 - ra; if (eot > 180) eot -= 360; if (eot < -180) eot += 360;
  const noonUT = 720 - 4 * lonE - 4 * eot;
  const cosH = (sin(-0.833) - sin(lat) * sin(dec)) / (cos(lat) * cos(dec));
  if (cosH > 1 || cosH < -1) return null;
  const H = Math.acos(cosH) / R;
  return { rise: (noonUT - 4 * H) / 60 + tz, set: (noonUT + 4 * H) / 60 + tz };
}
