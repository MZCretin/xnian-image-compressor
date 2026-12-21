(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err2) =>
    function __init() {
      if (err2) throw err2[0];
      try {
        return (fn && (res = (0, fn[__getOwnPropNames(fn)[0]])((fn = 0))), res);
      } catch (e) {
        throw ((err2 = [e]), e);
      }
    };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // ../../../..node_modules/fflate/esm/browser.js
  var browser_exports = {};
  __export(browser_exports, {
    AsyncCompress: () => AsyncGzip,
    AsyncDecompress: () => AsyncDecompress,
    AsyncDeflate: () => AsyncDeflate,
    AsyncGunzip: () => AsyncGunzip,
    AsyncGzip: () => AsyncGzip,
    AsyncInflate: () => AsyncInflate,
    AsyncUnzipInflate: () => AsyncUnzipInflate,
    AsyncUnzlib: () => AsyncUnzlib,
    AsyncZipDeflate: () => AsyncZipDeflate,
    AsyncZlib: () => AsyncZlib,
    Compress: () => Gzip,
    DecodeUTF8: () => DecodeUTF8,
    Decompress: () => Decompress,
    Deflate: () => Deflate,
    EncodeUTF8: () => EncodeUTF8,
    FlateErrorCode: () => FlateErrorCode,
    Gunzip: () => Gunzip,
    Gzip: () => Gzip,
    Inflate: () => Inflate,
    Unzip: () => Unzip,
    UnzipInflate: () => UnzipInflate,
    UnzipPassThrough: () => UnzipPassThrough,
    Unzlib: () => Unzlib,
    Zip: () => Zip,
    ZipDeflate: () => ZipDeflate,
    ZipPassThrough: () => ZipPassThrough,
    Zlib: () => Zlib,
    compress: () => gzip,
    compressSync: () => gzipSync,
    decompress: () => decompress,
    decompressSync: () => decompressSync,
    deflate: () => deflate,
    deflateSync: () => deflateSync,
    gunzip: () => gunzip,
    gunzipSync: () => gunzipSync,
    gzip: () => gzip,
    gzipSync: () => gzipSync,
    inflate: () => inflate,
    inflateSync: () => inflateSync,
    strFromU8: () => strFromU8,
    strToU8: () => strToU8,
    unzip: () => unzip,
    unzipSync: () => unzipSync,
    unzlib: () => unzlib,
    unzlibSync: () => unzlibSync,
    zip: () => zip,
    zipSync: () => zipSync,
    zlib: () => zlib,
    zlibSync: () => zlibSync,
  });
  function StrmOpt(opts, cb) {
    if (typeof opts == "function") ((cb = opts), (opts = {}));
    this.ondata = cb;
    return opts;
  }
  function deflate(data, opts, cb) {
    if (!cb) ((cb = opts), (opts = {}));
    if (typeof cb != "function") err(7);
    return cbify(
      data,
      opts,
      [bDflt],
      function (ev) {
        return pbf(deflateSync(ev.data[0], ev.data[1]));
      },
      0,
      cb,
    );
  }
  function deflateSync(data, opts) {
    return dopt(data, opts || {}, 0, 0);
  }
  function inflate(data, opts, cb) {
    if (!cb) ((cb = opts), (opts = {}));
    if (typeof cb != "function") err(7);
    return cbify(
      data,
      opts,
      [bInflt],
      function (ev) {
        return pbf(inflateSync(ev.data[0], gopt(ev.data[1])));
      },
      1,
      cb,
    );
  }
  function inflateSync(data, opts) {
    return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
  }
  function gzip(data, opts, cb) {
    if (!cb) ((cb = opts), (opts = {}));
    if (typeof cb != "function") err(7);
    return cbify(
      data,
      opts,
      [
        bDflt,
        gze,
        function () {
          return [gzipSync];
        },
      ],
      function (ev) {
        return pbf(gzipSync(ev.data[0], ev.data[1]));
      },
      2,
      cb,
    );
  }
  function gzipSync(data, opts) {
    if (!opts) opts = {};
    var c = crc(),
      l = data.length;
    c.p(data);
    var d = dopt(data, opts, gzhl(opts), 8),
      s = d.length;
    return (gzh(d, opts), wbytes(d, s - 8, c.d()), wbytes(d, s - 4, l), d);
  }
  function gunzip(data, opts, cb) {
    if (!cb) ((cb = opts), (opts = {}));
    if (typeof cb != "function") err(7);
    return cbify(
      data,
      opts,
      [
        bInflt,
        guze,
        function () {
          return [gunzipSync];
        },
      ],
      function (ev) {
        return pbf(gunzipSync(ev.data[0], ev.data[1]));
      },
      3,
      cb,
    );
  }
  function gunzipSync(data, opts) {
    var st = gzs(data),
      sc = data.length - st - 8,
      su = gzl(data);
    if (sc < 0 || su > sc * 1032) err(6, "invalid gzip data");
    return inflt(
      data.subarray(st, -8),
      { i: 2 },
      (opts && opts.out) || new u8(su),
      opts && opts.dictionary,
    );
  }
  function zlib(data, opts, cb) {
    if (!cb) ((cb = opts), (opts = {}));
    if (typeof cb != "function") err(7);
    return cbify(
      data,
      opts,
      [
        bDflt,
        zle,
        function () {
          return [zlibSync];
        },
      ],
      function (ev) {
        return pbf(zlibSync(ev.data[0], ev.data[1]));
      },
      4,
      cb,
    );
  }
  function zlibSync(data, opts) {
    if (!opts) opts = {};
    var a = adler();
    a.p(data);
    var d = dopt(data, opts, opts.dictionary ? 6 : 2, 4);
    return (zlh(d, opts), wbytes(d, d.length - 4, a.d()), d);
  }
  function unzlib(data, opts, cb) {
    if (!cb) ((cb = opts), (opts = {}));
    if (typeof cb != "function") err(7);
    return cbify(
      data,
      opts,
      [
        bInflt,
        zule,
        function () {
          return [unzlibSync];
        },
      ],
      function (ev) {
        return pbf(unzlibSync(ev.data[0], gopt(ev.data[1])));
      },
      5,
      cb,
    );
  }
  function unzlibSync(data, opts) {
    return inflt(
      data.subarray(zls(data, opts && opts.dictionary), -4),
      { i: 2 },
      opts && opts.out,
      opts && opts.dictionary,
    );
  }
  function decompress(data, opts, cb) {
    if (!cb) ((cb = opts), (opts = {}));
    if (typeof cb != "function") err(7);
    return data[0] == 31 && data[1] == 139 && data[2] == 8
      ? gunzip(data, opts, cb)
      : (data[0] & 15) != 8 ||
          data[0] >> 4 > 7 ||
          ((data[0] << 8) | data[1]) % 31
        ? inflate(data, opts, cb)
        : unzlib(data, opts, cb);
  }
  function decompressSync(data, opts) {
    return data[0] == 31 && data[1] == 139 && data[2] == 8
      ? gunzipSync(data, opts)
      : (data[0] & 15) != 8 ||
          data[0] >> 4 > 7 ||
          ((data[0] << 8) | data[1]) % 31
        ? inflateSync(data, opts)
        : unzlibSync(data, opts);
  }
  function strToU8(str, latin1) {
    if (latin1) {
      var ar_1 = new u8(str.length);
      for (var i2 = 0; i2 < str.length; ++i2) ar_1[i2] = str.charCodeAt(i2);
      return ar_1;
    }
    if (te) return te.encode(str);
    var l = str.length;
    var ar = new u8(str.length + (str.length >> 1));
    var ai = 0;
    var w = function (v) {
      ar[ai++] = v;
    };
    for (var i2 = 0; i2 < l; ++i2) {
      if (ai + 5 > ar.length) {
        var n = new u8(ai + 8 + ((l - i2) << 1));
        n.set(ar);
        ar = n;
      }
      var c = str.charCodeAt(i2);
      if (c < 128 || latin1) w(c);
      else if (c < 2048) (w(192 | (c >> 6)), w(128 | (c & 63)));
      else if (c > 55295 && c < 57344)
        ((c = (65536 + ((c & 1023) << 10)) | (str.charCodeAt(++i2) & 1023)),
          w(240 | (c >> 18)),
          w(128 | ((c >> 12) & 63)),
          w(128 | ((c >> 6) & 63)),
          w(128 | (c & 63)));
      else (w(224 | (c >> 12)), w(128 | ((c >> 6) & 63)), w(128 | (c & 63)));
    }
    return slc(ar, 0, ai);
  }
  function strFromU8(dat, latin1) {
    if (latin1) {
      var r = "";
      for (var i2 = 0; i2 < dat.length; i2 += 16384)
        r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
      return r;
    } else if (td) {
      return td.decode(dat);
    } else {
      var _a2 = dutf8(dat),
        s = _a2.s,
        r = _a2.r;
      if (r.length) err(8);
      return s;
    }
  }
  function zip(data, opts, cb) {
    if (!cb) ((cb = opts), (opts = {}));
    if (typeof cb != "function") err(7);
    var r = /* @__PURE__ */ Object.create(null);
    fltn(data, "", r, opts);
    var k = Object.keys(r);
    var lft = k.length,
      o = 0,
      tot = 0;
    var slft = lft,
      files = new Array(lft);
    var term = [];
    var tAll = function () {
      for (var i3 = 0; i3 < term.length; ++i3) term[i3]();
    };
    var cbd = function (a, b) {
      mt(function () {
        cb(a, b);
      });
    };
    mt(function () {
      cbd = cb;
    });
    var cbf = function () {
      var out = new u8(tot + zfl(slft, o)),
        oe = o,
        cdl = tot - o;
      for (var i3 = 0; i3 < slft; ++i3) {
        var f = files[i3];
        try {
          out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
          o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
        } catch (e) {
          return cbd(e, null);
        }
      }
      wzf(out, o, 0, files.length, cdl, oe);
      cbd(null, out);
    };
    if (!lft) cbf();
    var _loop_1 = function (i3) {
      var fn = k[i3];
      var _a2 = r[fn],
        file = _a2[0],
        p = _a2[1];
      var c = crc(),
        size = file.length;
      c.p(file);
      var f = strToU8(fn),
        s = f.length;
      var com = p.comment,
        m = com && strToU8(com),
        ms = m ? m.length : 0;
      var exl;
      var compression = p.level == 0 ? 0 : 8;
      var cbl = function (e, d) {
        if (e) {
          i3 = slft;
          tAll();
          cbd(e, null);
        } else {
          var l = d.length;
          files[i3] = mrg(p, {
            size,
            crc: c.d(),
            c: d,
            f,
            m,
            u: s != fn.length || (m && com.length != ms),
            o,
            compression,
          });
          var linc = 30 + s + exl + z64es(size, l, -1) + l;
          tot += linc + 46 + s + exl + z64es(size, l, o) + ms;
          o += linc;
          if (!--lft) cbf();
        }
      };
      try {
        exl = exfl(p.extra);
        if (s > 65535) err(11);
        if (ms > 65535) err(15);
        if (!compression) cbl(null, file);
        else if (size < 16e4)
          mt(function () {
            try {
              cbl(null, deflateSync(file, p));
            } catch (e) {
              cbl(e, null);
            }
          });
        else term.push(deflate(file, p, cbl));
      } catch (e) {
        cbl(e, null);
      }
      out_i_1 = i3;
    };
    var out_i_1;
    for (var i2 = 0; i2 < slft; ++i2) {
      _loop_1(i2);
      i2 = out_i_1;
    }
    return tAll;
  }
  function zipSync(data, opts) {
    if (!opts) opts = {};
    var r = /* @__PURE__ */ Object.create(null);
    var files = [];
    fltn(data, "", r, opts);
    var o = 0;
    var tot = 0;
    for (var fn in r) {
      var _a2 = r[fn],
        file = _a2[0],
        p = _a2[1];
      var compression = p.level == 0 ? 0 : 8;
      var f = strToU8(fn),
        s = f.length;
      var com = p.comment,
        m = com && strToU8(com),
        ms = m ? m.length : 0;
      var exl = exfl(p.extra);
      if (s > 65535) err(11);
      if (ms > 65535) err(15);
      var d = compression ? deflateSync(file, p) : file,
        l = d.length;
      var c = crc();
      c.p(file);
      files.push(
        mrg(p, {
          size: file.length,
          crc: c.d(),
          c: d,
          f,
          m,
          u: s != fn.length || (m && com.length != ms),
          o,
          compression,
        }),
      );
      var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
      tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms;
      o += linc;
    }
    var out = new u8(tot + zfl(files.length, o)),
      oe = o,
      cdl = tot - o;
    for (var i2 = 0; i2 < files.length; ++i2) {
      var f = files[i2];
      out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
      o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
    }
    wzf(out, o, 0, files.length, cdl, oe);
    return out;
  }
  function unzip(data, opts, cb) {
    if (!cb) ((cb = opts), (opts = {}));
    if (typeof cb != "function") err(7);
    var term = [];
    var tAll = function () {
      for (var i3 = 0; i3 < term.length; ++i3) term[i3]();
    };
    var files = /* @__PURE__ */ Object.create(null);
    var cbd = function (a, b) {
      mt(function () {
        cb(a, b);
      });
    };
    mt(function () {
      cbd = cb;
    });
    var l = data.length;
    var e = l - 22;
    for (; b4(data, e) != 101010256; --e) {
      if (e < 0 || l - e > 65558) {
        cbd(err(13, 0, 1), null);
        return tAll;
      }
    }
    var lft = b2(data, e + 8);
    var o = b4(data, e + 16);
    if (b4(data, e - 20) == 117853008) {
      var ze = b8(data, e - 12);
      if (b4(data, ze) == 101075792) {
        lft = b4(data, ze + 32);
        o = b8(data, ze + 48);
      }
    }
    if (lft) {
      var slft_1 = lft;
      var fltr = opts && opts.filter;
      var fnd = opts && opts.filenameDecoder;
      var _loop_3 = function (i3) {
        var fn;
        var cbl = function (e2, d) {
          if (e2) {
            i3 = slft_1;
            tAll();
            cbd(e2, null);
          } else {
            if (d) files[fn] = d;
            if (!--lft) cbd(null, files);
          }
        };
        try {
          var _a2 = zh(data, o, fnd),
            c = _a2[0],
            mtm = _a2[1],
            sc_2 = _a2[2],
            su_2 = _a2[3],
            tfn = _a2[4],
            no = _a2[5],
            ea = _a2[6],
            off = _a2[7],
            b_1 = slzh(data, off);
          fn = tfn;
          o = no;
          if (o > l || b_1 + sc_2 > l || (c == 8 && su_2 > sc_2 * 1032))
            err(13);
          if (
            !fltr ||
            fltr({
              name: fn,
              compression: c,
              mtime: mtm,
              attrs: ea,
              size: sc_2,
              originalSize: su_2,
            })
          ) {
            if (!c) cbl(null, slc(data, b_1, b_1 + sc_2));
            else if (c == 8) {
              if (su_2 < 524288 || sc_2 > 0.8 * su_2)
                mt(function () {
                  try {
                    cbl(
                      null,
                      inflateSync(data.subarray(b_1, b_1 + sc_2), {
                        out: new u8(su_2),
                      }),
                    );
                  } catch (e2) {
                    cbl(e2, null);
                  }
                });
              else
                term.push(
                  inflate(
                    slc(data, b_1, b_1 + sc_2),
                    { size: su_2, consume: true },
                    cbl,
                  ),
                );
            } else err(14, "unknown compression type " + c);
          } else cbl(null, null);
        } catch (e2) {
          cbl(e2, null);
        }
        out_i_2 = i3;
      };
      var out_i_2;
      for (var i2 = 0; i2 < slft_1; ++i2) {
        _loop_3(i2);
        i2 = out_i_2;
      }
    } else cbd(null, files);
    return tAll;
  }
  function unzipSync(data, opts) {
    var files = /* @__PURE__ */ Object.create(null);
    var l = data.length;
    var e = l - 22;
    for (; b4(data, e) != 101010256; --e) {
      if (e < 0 || l - e > 65558) err(13);
    }
    var c = b2(data, e + 8);
    var o = b4(data, e + 16);
    if (b4(data, e - 20) == 117853008) {
      var ze = b8(data, e - 12);
      if (b4(data, ze) == 101075792) {
        c = b4(data, ze + 32);
        o = b8(data, ze + 48);
      }
    }
    if (!c) return files;
    var fltr = opts && opts.filter;
    var fnd = opts && opts.filenameDecoder;
    for (var i2 = 0; i2 < c; ++i2) {
      var _a2 = zh(data, o, fnd),
        c_1 = _a2[0],
        mtm = _a2[1],
        sc = _a2[2],
        su = _a2[3],
        fn = _a2[4],
        no = _a2[5],
        ea = _a2[6],
        off = _a2[7],
        b = slzh(data, off);
      o = no;
      if (o > l || b + sc > l || (c_1 == 8 && su > sc * 1032)) err(13);
      if (
        !fltr ||
        fltr({
          name: fn,
          compression: c_1,
          mtime: mtm,
          attrs: ea,
          size: sc,
          originalSize: su,
        })
      ) {
        if (!c_1) files[fn] = slc(data, b, b + sc);
        else if (c_1 == 8)
          files[fn] = inflateSync(data.subarray(b, b + sc), {
            out: new u8(su),
          });
        else err(14, "unknown compression type " + c_1);
      }
    }
    return files;
  }
  var ch2,
    wk,
    u8,
    u16,
    i32,
    fleb,
    fdeb,
    clim,
    freb,
    _a,
    fl,
    revfl,
    _b,
    fd,
    revfd,
    rev,
    x,
    i,
    hMap,
    flt,
    i,
    i,
    i,
    i,
    fdt,
    i,
    flm,
    flrm,
    fdm,
    fdrm,
    max,
    bits,
    bits16,
    shft,
    slc,
    FlateErrorCode,
    ec,
    err,
    inflt,
    wbits,
    wbits16,
    hTree,
    ln,
    lc,
    clen,
    wfblk,
    wblk,
    deo,
    et,
    dflt,
    crct,
    crc,
    adler,
    dopt,
    mrg,
    wcln,
    ch,
    wrkr,
    bInflt,
    bDflt,
    gze,
    guze,
    zle,
    zule,
    pbf,
    gopt,
    cbify,
    astrmify,
    b2,
    b4,
    b8,
    wbytes,
    wbytes8,
    gzh,
    gzs,
    gzl,
    gzhl,
    zlh,
    zls,
    Deflate,
    AsyncDeflate,
    Inflate,
    AsyncInflate,
    Gzip,
    AsyncGzip,
    Gunzip,
    AsyncGunzip,
    Zlib,
    AsyncZlib,
    Unzlib,
    AsyncUnzlib,
    Decompress,
    AsyncDecompress,
    fltn,
    te,
    td,
    tds,
    dutf8,
    DecodeUTF8,
    EncodeUTF8,
    dbf,
    slzh,
    dzs,
    rzd,
    zh,
    z64hs,
    exfl,
    z64es,
    wzh,
    zfl,
    wzf,
    ZipPassThrough,
    ZipDeflate,
    AsyncZipDeflate,
    Zip,
    UnzipPassThrough,
    UnzipInflate,
    AsyncUnzipInflate,
    Unzip,
    mt;
  var init_browser = __esm({
    "../../../..node_modules/fflate/esm/browser.js"() {
      ch2 = {};
      wk = function (c, id, msg, cb) {
        var w = new Worker(
          ch2[id] ||
            (ch2[id] = URL.createObjectURL(
              new Blob(
                [
                  c +
                    ';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})',
                ],
                { type: "text/javascript" },
              ),
            )),
        );
        w.onmessage = function (e) {
          var d = e.data,
            ed = d.$e$;
          if (ed) {
            var err2 = new Error(ed[0]);
            err2["code"] = ed[1];
            err2.stack = ed[2];
            cb(err2, null);
          } else cb(null, d);
        };
        w.postMessage(msg);
        return w;
      };
      u8 = Uint8Array;
      u16 = Uint16Array;
      i32 = Int32Array;
      fleb = new u8([
        0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4,
        5, 5, 5, 5, 0, /* unused */
        0, 0, /* impossible */
        0,
      ]);
      fdeb = new u8([
        0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10,
        10, 11, 11, 12, 12, 13, 13, /* unused */
        0, 0,
      ]);
      clim = new u8([
        16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
      ]);
      freb = function (eb, start) {
        var b = new u16(31);
        for (var i2 = 0; i2 < 31; ++i2) {
          b[i2] = start += 1 << eb[i2 - 1];
        }
        var r = new i32(b[30]);
        for (var i2 = 1; i2 < 30; ++i2) {
          for (var j = b[i2]; j < b[i2 + 1]; ++j) {
            r[j] = ((j - b[i2]) << 5) | i2;
          }
        }
        return { b, r };
      };
      _a = freb(fleb, 2);
      fl = _a.b;
      revfl = _a.r;
      ((fl[28] = 258), (revfl[258] = 28));
      _b = freb(fdeb, 0);
      fd = _b.b;
      revfd = _b.r;
      rev = new u16(32768);
      for (i = 0; i < 32768; ++i) {
        x = ((i & 43690) >> 1) | ((i & 21845) << 1);
        x = ((x & 52428) >> 2) | ((x & 13107) << 2);
        x = ((x & 61680) >> 4) | ((x & 3855) << 4);
        rev[i] = (((x & 65280) >> 8) | ((x & 255) << 8)) >> 1;
      }
      hMap = function (cd, mb, r) {
        var s = cd.length;
        var i2 = 0;
        var l = new u16(mb);
        for (; i2 < s; ++i2) {
          if (cd[i2]) ++l[cd[i2] - 1];
        }
        var le = new u16(mb);
        for (i2 = 1; i2 < mb; ++i2) {
          le[i2] = (le[i2 - 1] + l[i2 - 1]) << 1;
        }
        var co;
        if (r) {
          co = new u16(1 << mb);
          var rvb = 15 - mb;
          for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
              var sv = (i2 << 4) | cd[i2];
              var r_1 = mb - cd[i2];
              var v = le[cd[i2] - 1]++ << r_1;
              for (var m = v | ((1 << r_1) - 1); v <= m; ++v) {
                co[rev[v] >> rvb] = sv;
              }
            }
          }
        } else {
          co = new u16(s);
          for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
              co[i2] = rev[le[cd[i2] - 1]++] >> (15 - cd[i2]);
            }
          }
        }
        return co;
      };
      flt = new u8(288);
      for (i = 0; i < 144; ++i) flt[i] = 8;
      for (i = 144; i < 256; ++i) flt[i] = 9;
      for (i = 256; i < 280; ++i) flt[i] = 7;
      for (i = 280; i < 288; ++i) flt[i] = 8;
      fdt = new u8(32);
      for (i = 0; i < 32; ++i) fdt[i] = 5;
      flm = /* @__PURE__ */ hMap(flt, 9, 0);
      flrm = /* @__PURE__ */ hMap(flt, 9, 1);
      fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
      fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
      max = function (a) {
        var m = a[0];
        for (var i2 = 1; i2 < a.length; ++i2) {
          if (a[i2] > m) m = a[i2];
        }
        return m;
      };
      bits = function (d, p, m) {
        var o = (p / 8) | 0;
        return ((d[o] | (d[o + 1] << 8)) >> (p & 7)) & m;
      };
      bits16 = function (d, p) {
        var o = (p / 8) | 0;
        return (d[o] | (d[o + 1] << 8) | (d[o + 2] << 16)) >> (p & 7);
      };
      shft = function (p) {
        return ((p + 7) / 8) | 0;
      };
      slc = function (v, s, e) {
        if (s == null || s < 0) s = 0;
        if (e == null || e > v.length) e = v.length;
        return new u8(v.subarray(s, e));
      };
      FlateErrorCode = {
        UnexpectedEOF: 0,
        InvalidBlockType: 1,
        InvalidLengthLiteral: 2,
        InvalidDistance: 3,
        StreamFinished: 4,
        NoStreamHandler: 5,
        InvalidHeader: 6,
        NoCallback: 7,
        InvalidUTF8: 8,
        InvalidExtraField: 9,
        InvalidDate: 10,
        FilenameTooLong: 11,
        StreamFinishing: 12,
        InvalidZipData: 13,
        UnknownCompressionMethod: 14,
        CommentTooLong: 15,
      };
      ec = [
        "unexpected EOF",
        "invalid block type",
        "invalid length/literal",
        "invalid distance",
        "stream finished",
        "no stream handler",
        ,
        // determined by compression function
        "no callback",
        "invalid UTF-8 data",
        "invalid extra field",
        "date not in range 1980-2099",
        "filename too long",
        "stream finishing",
        "invalid zip data",
        // determined by unknown compression method
        "comment too long",
      ];
      err = function (ind, msg, nt) {
        var e = new Error(msg || ec[ind]);
        e.code = ind;
        if (Error.captureStackTrace) Error.captureStackTrace(e, err);
        if (!nt) throw e;
        return e;
      };
      inflt = function (dat, st, buf, dict) {
        var sl = dat.length,
          dl = dict ? dict.length : 0,
          tbts = sl * 8;
        var noBuf = !buf,
          fst = st.i;
        var resize = noBuf || fst != 2;
        var final = st.f || 0,
          pos = st.p || 0,
          bt = st.b || 0,
          lm = st.l,
          dm = st.d,
          lbt = st.m,
          dbt = st.n;
        if (!sl || (final && !lm))
          return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
        if (noBuf) buf = new u8(sl * 3);
        var cbuf = function (l2) {
          var bl = buf.length;
          if (l2 > bl) {
            var nbuf = new u8(Math.max(bl * 2, l2));
            nbuf.set(buf);
            buf = nbuf;
          }
        };
        do {
          if (!lm) {
            final = bits(dat, pos, 1);
            var type = bits(dat, pos + 1, 3);
            pos += 3;
            if (!type) {
              var s = shft(pos) + 4,
                l = dat[s - 4] | (dat[s - 3] << 8),
                t = s + l;
              if (t > sl) {
                if (fst) err(0);
                break;
              }
              if (resize) cbuf(bt + l);
              buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
              ((st.b = bt += l), (st.p = pos = t * 8), (st.f = final));
              continue;
            } else if (type == 1)
              ((lm = flrm), (dm = fdrm), (lbt = 9), (dbt = 5));
            else if (type == 2) {
              var hLit = bits(dat, pos, 31) + 257,
                hcLen = bits(dat, pos + 10, 15) + 4;
              var tl = hLit + bits(dat, pos + 5, 31) + 1;
              pos += 14;
              var ldt = new u8(tl);
              var clt = new u8(19);
              for (var i2 = 0; i2 < hcLen; ++i2) {
                clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
              }
              pos += hcLen * 3;
              var clb = max(clt),
                clbmsk = (1 << clb) - 1;
              var clm = hMap(clt, clb, 1);
              for (var i2 = 0; i2 < tl;) {
                var r = clm[bits(dat, pos, clbmsk)];
                pos += r & 15;
                var s = r >> 4;
                if (s < 16) {
                  ldt[i2++] = s;
                } else {
                  var c = 0,
                    n = 0;
                  if (s == 16)
                    ((n = 3 + bits(dat, pos, 3)),
                      (pos += 2),
                      (c = ldt[i2 - 1]));
                  else if (s == 17) ((n = 3 + bits(dat, pos, 7)), (pos += 3));
                  else if (s == 18)
                    ((n = 11 + bits(dat, pos, 127)), (pos += 7));
                  while (n--) ldt[i2++] = c;
                }
              }
              var lt = ldt.subarray(0, hLit),
                dt = ldt.subarray(hLit);
              lbt = max(lt);
              dbt = max(dt);
              lm = hMap(lt, lbt, 1);
              dm = hMap(dt, dbt, 1);
            } else err(1);
            if (pos > tbts) {
              if (fst) err(0);
              break;
            }
          }
          if (resize) cbuf(bt + 131072);
          var lms = (1 << lbt) - 1,
            dms = (1 << dbt) - 1;
          var lpos = pos;
          for (; ; lpos = pos) {
            var c = lm[bits16(dat, pos) & lms],
              sym = c >> 4;
            pos += c & 15;
            if (pos > tbts) {
              if (fst) err(0);
              break;
            }
            if (!c) err(2);
            if (sym < 256) buf[bt++] = sym;
            else if (sym == 256) {
              ((lpos = pos), (lm = null));
              break;
            } else {
              var add = sym - 254;
              if (sym > 264) {
                var i2 = sym - 257,
                  b = fleb[i2];
                add = bits(dat, pos, (1 << b) - 1) + fl[i2];
                pos += b;
              }
              var d = dm[bits16(dat, pos) & dms],
                dsym = d >> 4;
              if (!d) err(3);
              pos += d & 15;
              var dt = fd[dsym];
              if (dsym > 3) {
                var b = fdeb[dsym];
                ((dt += bits16(dat, pos) & ((1 << b) - 1)), (pos += b));
              }
              if (pos > tbts) {
                if (fst) err(0);
                break;
              }
              if (resize) cbuf(bt + 131072);
              var end = bt + add;
              if (bt < dt) {
                var shift = dl - dt,
                  dend = Math.min(dt, end);
                if (shift + bt < 0) err(3);
                for (; bt < dend; ++bt) buf[bt] = dict[shift + bt];
              }
              for (; bt < end; ++bt) buf[bt] = buf[bt - dt];
            }
          }
          ((st.l = lm), (st.p = lpos), (st.b = bt), (st.f = final));
          if (lm) ((final = 1), (st.m = lbt), (st.d = dm), (st.n = dbt));
        } while (!final && (resize || bt < buf.length));
        return bt != buf.length && noBuf
          ? slc(buf, 0, bt)
          : buf.subarray(0, bt);
      };
      wbits = function (d, p, v) {
        v <<= p & 7;
        var o = (p / 8) | 0;
        d[o] |= v;
        d[o + 1] |= v >> 8;
      };
      wbits16 = function (d, p, v) {
        v <<= p & 7;
        var o = (p / 8) | 0;
        d[o] |= v;
        d[o + 1] |= v >> 8;
        d[o + 2] |= v >> 16;
      };
      hTree = function (d, mb) {
        var t = [];
        for (var i2 = 0; i2 < d.length; ++i2) {
          if (d[i2]) t.push({ s: i2, f: d[i2] });
        }
        var s = t.length;
        var t2 = t.slice();
        if (s <= 1) {
          var c = s && t[0].s;
          var v = new u8(c + 1);
          v[c] = 1;
          return { t: v, l: 1 };
        }
        t.sort(function (a, b) {
          return a.f - b.f;
        });
        t.push({ s: -1, f: 25001 });
        var l = t[0],
          r = t[1],
          i0 = 0,
          i1 = 1,
          i22 = 2;
        t[0] = { s: -1, f: l.f + r.f, l, r };
        while (i1 != s - 1) {
          l = t[t[i0].f < t[i22].f ? i0++ : i22++];
          r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
          t[i1++] = { s: -1, f: l.f + r.f, l, r };
        }
        var maxSym = t2[0].s;
        for (var i2 = 1; i2 < s; ++i2) {
          if (t2[i2].s > maxSym) maxSym = t2[i2].s;
        }
        var tr = new u16(maxSym + 1);
        var mbt = ln(t[i1 - 1], tr, 0);
        if (mbt > mb) {
          var i2 = 0,
            dt = 0;
          var lft = mbt - mb,
            cst = 1 << lft;
          t2.sort(function (a, b) {
            return tr[b.s] - tr[a.s] || a.f - b.f;
          });
          for (; i2 < s; ++i2) {
            var i2_1 = t2[i2].s;
            if (tr[i2_1] > mb) {
              dt += cst - (1 << (mbt - tr[i2_1]));
              tr[i2_1] = mb;
            } else break;
          }
          dt >>= lft;
          while (dt > 0) {
            var i2_2 = t2[i2].s;
            if (tr[i2_2] < mb) dt -= 1 << (mb - tr[i2_2]++ - 1);
            else ++i2;
          }
          for (; i2 >= 0 && dt; --i2) {
            var i2_3 = t2[i2].s;
            if (tr[i2_3] == mb) {
              --tr[i2_3];
              ++dt;
            }
          }
          mbt = mb;
        }
        return { t: new u8(tr), l: mbt };
      };
      ln = function (n, l, d) {
        return n.s == -1
          ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1))
          : (l[n.s] = d);
      };
      lc = function (c) {
        var s = c.length;
        while (s && !c[--s]);
        var cl = new u16(++s);
        var cli = 0,
          cln = c[0],
          cls = 1;
        var w = function (v) {
          cl[cli++] = v;
        };
        for (var i2 = 1; i2 <= s; ++i2) {
          if (c[i2] == cln && i2 != s) ++cls;
          else {
            if (!cln && cls > 2) {
              for (; cls > 138; cls -= 138) w(32754);
              if (cls > 2) {
                w(
                  cls > 10
                    ? ((cls - 11) << 5) | 28690
                    : ((cls - 3) << 5) | 12305,
                );
                cls = 0;
              }
            } else if (cls > 3) {
              (w(cln), --cls);
              for (; cls > 6; cls -= 6) w(8304);
              if (cls > 2) (w(((cls - 3) << 5) | 8208), (cls = 0));
            }
            while (cls--) w(cln);
            cls = 1;
            cln = c[i2];
          }
        }
        return { c: cl.subarray(0, cli), n: s };
      };
      clen = function (cf, cl) {
        var l = 0;
        for (var i2 = 0; i2 < cl.length; ++i2) l += cf[i2] * cl[i2];
        return l;
      };
      wfblk = function (out, pos, dat) {
        var s = dat.length;
        var o = shft(pos + 2);
        out[o] = s;
        out[o + 1] = s >> 8;
        out[o + 2] = out[o] ^ 255;
        out[o + 3] = out[o + 1] ^ 255;
        for (var i2 = 0; i2 < s; ++i2) out[o + i2 + 4] = dat[i2];
        return (o + 4 + s) * 8;
      };
      wblk = function (dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
        wbits(out, p++, final);
        ++lf[256];
        var _a2 = hTree(lf, 15),
          dlt = _a2.t,
          mlb = _a2.l;
        var _b2 = hTree(df, 15),
          ddt = _b2.t,
          mdb = _b2.l;
        var _c = lc(dlt),
          lclt = _c.c,
          nlc = _c.n;
        var _d = lc(ddt),
          lcdt = _d.c,
          ndc = _d.n;
        var lcfreq = new u16(19);
        for (var i2 = 0; i2 < lclt.length; ++i2) ++lcfreq[lclt[i2] & 31];
        for (var i2 = 0; i2 < lcdt.length; ++i2) ++lcfreq[lcdt[i2] & 31];
        var _e = hTree(lcfreq, 7),
          lct = _e.t,
          mlcb = _e.l;
        var nlcc = 19;
        for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc);
        var flen = (bl + 5) << 3;
        var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
        var dtlen =
          clen(lf, dlt) +
          clen(df, ddt) +
          eb +
          14 +
          3 * nlcc +
          clen(lcfreq, lct) +
          2 * lcfreq[16] +
          3 * lcfreq[17] +
          7 * lcfreq[18];
        if (bs >= 0 && flen <= ftlen && flen <= dtlen)
          return wfblk(out, p, dat.subarray(bs, bs + bl));
        var lm, ll, dm, dl;
        (wbits(out, p, 1 + (dtlen < ftlen)), (p += 2));
        if (dtlen < ftlen) {
          ((lm = hMap(dlt, mlb, 0)),
            (ll = dlt),
            (dm = hMap(ddt, mdb, 0)),
            (dl = ddt));
          var llm = hMap(lct, mlcb, 0);
          wbits(out, p, nlc - 257);
          wbits(out, p + 5, ndc - 1);
          wbits(out, p + 10, nlcc - 4);
          p += 14;
          for (var i2 = 0; i2 < nlcc; ++i2)
            wbits(out, p + 3 * i2, lct[clim[i2]]);
          p += 3 * nlcc;
          var lcts = [lclt, lcdt];
          for (var it = 0; it < 2; ++it) {
            var clct = lcts[it];
            for (var i2 = 0; i2 < clct.length; ++i2) {
              var len = clct[i2] & 31;
              (wbits(out, p, llm[len]), (p += lct[len]));
              if (len > 15)
                (wbits(out, p, (clct[i2] >> 5) & 127), (p += clct[i2] >> 12));
            }
          }
        } else {
          ((lm = flm), (ll = flt), (dm = fdm), (dl = fdt));
        }
        for (var i2 = 0; i2 < li; ++i2) {
          var sym = syms[i2];
          if (sym > 255) {
            var len = (sym >> 18) & 31;
            (wbits16(out, p, lm[len + 257]), (p += ll[len + 257]));
            if (len > 7) (wbits(out, p, (sym >> 23) & 31), (p += fleb[len]));
            var dst = sym & 31;
            (wbits16(out, p, dm[dst]), (p += dl[dst]));
            if (dst > 3) (wbits16(out, p, (sym >> 5) & 8191), (p += fdeb[dst]));
          } else {
            (wbits16(out, p, lm[sym]), (p += ll[sym]));
          }
        }
        wbits16(out, p, lm[256]);
        return p + ll[256];
      };
      deo = /* @__PURE__ */ new i32([
        65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560,
        2117632,
      ]);
      et = /* @__PURE__ */ new u8(0);
      dflt = function (dat, lvl, plvl, pre, post, st) {
        var s = st.z == null ? dat.length : st.z;
        var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
        var w = o.subarray(pre, o.length - post);
        var lst = st.l;
        var pos = (st.r || 0) & 7,
          wi = st.w || 0;
        if (lvl) {
          if (pos) w[0] = st.r >> 3;
          var opt = deo[lvl - 1];
          var n = opt >> 13,
            c = opt & 8191;
          var msk_1 = (1 << plvl) - 1;
          var prev = st.p || new u16(32768),
            head = st.h || new u16(msk_1 + 1);
          var bs1_1 = Math.ceil(plvl / 3),
            bs2_1 = 2 * bs1_1;
          var hsh = function (i3) {
            return (
              (dat[i3] ^ (dat[i3 + 1] << bs1_1) ^ (dat[i3 + 2] << bs2_1)) &
              msk_1
            );
          };
          var syms = new i32(25e3);
          var lf = new u16(288),
            df = new u16(32);
          var lc_1 = 0,
            eb = 0,
            i2 = st.i || 0,
            li = 0,
            bs = wi;
          for (; i2 + 2 < s; ++i2) {
            var hv = hsh(i2);
            var imod = i2 & 32767,
              pimod = head[hv];
            prev[imod] = pimod;
            head[hv] = imod;
            if (wi <= i2) {
              var rem = s - i2;
              if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
                pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
                ((li = lc_1 = eb = 0), (bs = i2));
                for (var j = 0; j < 286; ++j) lf[j] = 0;
                for (var j = 0; j < 30; ++j) df[j] = 0;
              }
              var l = 2,
                d = 0,
                ch_1 = c,
                dif = (imod - pimod) & 32767;
              if (rem > 2 && hv == hsh(i2 - dif)) {
                var maxn = Math.min(n, rem) - 1;
                var maxd = Math.min(32767, i2);
                var ml = Math.min(258, rem);
                while (dif <= maxd && --ch_1 && imod != pimod) {
                  if (dat[i2 + l] == dat[i2 + l - dif]) {
                    var nl = 0;
                    for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl);
                    if (nl > l) {
                      ((l = nl), (d = dif));
                      if (nl > maxn) break;
                      var mmd = Math.min(dif, nl - 2);
                      var md = 0;
                      for (var j = 0; j < mmd; ++j) {
                        var ti = (i2 - dif + j) & 32767;
                        var pti = prev[ti];
                        var cd = (ti - pti) & 32767;
                        if (cd > md) ((md = cd), (pimod = ti));
                      }
                    }
                  }
                  ((imod = pimod), (pimod = prev[imod]));
                  dif += (imod - pimod) & 32767;
                }
              }
              if (d) {
                syms[li++] = 268435456 | (revfl[l] << 18) | revfd[d];
                var lin = revfl[l] & 31,
                  din = revfd[d] & 31;
                eb += fleb[lin] + fdeb[din];
                ++lf[257 + lin];
                ++df[din];
                wi = i2 + l;
                ++lc_1;
              } else {
                syms[li++] = dat[i2];
                ++lf[dat[i2]];
              }
            }
          }
          for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
            syms[li++] = dat[i2];
            ++lf[dat[i2]];
          }
          pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
          if (!lst) {
            st.r = (pos & 7) | (w[(pos / 8) | 0] << 3);
            pos -= 7;
            ((st.h = head), (st.p = prev), (st.i = i2));
          }
        } else {
          var z = Math.max(s, wi + lst);
          for (var i2 = wi; i2 < z; i2 += 65535) {
            var e = i2 + 65535;
            if (e >= s) {
              w[(pos / 8) | 0] = lst;
              e = s;
            }
            pos = wfblk(w, pos + 1, dat.subarray(i2, e));
          }
          st.i = s;
        }
        return slc(o, 0, pre + shft(pos) + post);
      };
      crct = /* @__PURE__ */ (function () {
        var t = new Int32Array(256);
        for (var i2 = 0; i2 < 256; ++i2) {
          var c = i2,
            k = 9;
          while (--k) c = (c & 1 && -306674912) ^ (c >>> 1);
          t[i2] = c;
        }
        return t;
      })();
      crc = function () {
        var c = -1;
        return {
          p: function (d) {
            var cr = c;
            for (var i2 = 0; i2 < d.length; ++i2)
              cr = crct[(cr & 255) ^ d[i2]] ^ (cr >>> 8);
            c = cr;
          },
          d: function () {
            return ~c;
          },
        };
      };
      adler = function () {
        var a = 1,
          b = 0;
        return {
          p: function (d) {
            var n = a,
              m = b;
            var l = d.length | 0;
            for (var i2 = 0; i2 != l;) {
              var e = Math.min(i2 + 2655, l);
              for (; i2 < e; ++i2) m += n += d[i2];
              ((n = (n & 65535) + 15 * (n >> 16)),
                (m = (m & 65535) + 15 * (m >> 16)));
            }
            ((a = n), (b = m));
          },
          d: function () {
            ((a %= 65521), (b %= 65521));
            return (
              ((a & 255) << 24) |
              ((a & 65280) << 8) |
              ((b & 255) << 8) |
              (b >> 8)
            );
          },
        };
      };
      dopt = function (dat, opt, pre, post, st) {
        if (!st) {
          st = { l: 1 };
          if (opt.dictionary) {
            var dict = opt.dictionary.subarray(-32768);
            var newDat = new u8(dict.length + dat.length);
            newDat.set(dict);
            newDat.set(dat, dict.length);
            dat = newDat;
            st.w = dict.length;
          }
        }
        return dflt(
          dat,
          opt.level == null ? 6 : opt.level,
          opt.mem == null
            ? st.l
              ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5)
              : 20
            : 12 + opt.mem,
          pre,
          post,
          st,
        );
      };
      mrg = function (a, b) {
        var o = {};
        for (var k in a) o[k] = a[k];
        for (var k in b) o[k] = b[k];
        return o;
      };
      wcln = function (fn, fnStr, td2) {
        var dt = fn();
        var st = fn.toString();
        var ks = st
          .slice(st.indexOf("[") + 1, st.lastIndexOf("]"))
          .replace(/\s+/g, "")
          .split(",");
        for (var i2 = 0; i2 < dt.length; ++i2) {
          var v = dt[i2],
            k = ks[i2];
          if (typeof v == "function") {
            fnStr += ";" + k + "=";
            var st_1 = v.toString();
            if (v.prototype) {
              if (st_1.indexOf("[native code]") != -1) {
                var spInd = st_1.indexOf(" ", 8) + 1;
                fnStr += st_1.slice(spInd, st_1.indexOf("(", spInd));
              } else {
                fnStr += st_1;
                for (var t in v.prototype)
                  fnStr +=
                    ";" +
                    k +
                    ".prototype." +
                    t +
                    "=" +
                    v.prototype[t].toString();
              }
            } else fnStr += st_1;
          } else td2[k] = v;
        }
        return fnStr;
      };
      ch = [];
      wrkr = function (fns, init, exec, id, cb) {
        if (!ch[id]) {
          var fnStr = "",
            td_1 = {};
          for (var i2 = 0; i2 < fns.length; ++i2)
            fnStr = wcln(fns[i2], fnStr, td_1);
          ch[id] = { c: fnStr, e: td_1 };
        }
        var td2 = mrg({}, ch[id].e);
        return wk(
          ch[id].c +
            ";$x$=" +
            exec.toString() +
            ";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];" +
            init +
            "}",
          id,
          td2,
          cb,
        );
      };
      bInflt = function () {
        return [
          u8,
          u16,
          i32,
          fleb,
          fdeb,
          clim,
          fl,
          fd,
          flrm,
          fdrm,
          rev,
          ec,
          hMap,
          max,
          bits,
          bits16,
          shft,
          slc,
          err,
          inflt,
          inflateSync,
          pbf,
          gopt,
        ];
      };
      bDflt = function () {
        return [
          u8,
          u16,
          i32,
          fleb,
          fdeb,
          clim,
          revfl,
          revfd,
          flm,
          flt,
          fdm,
          fdt,
          rev,
          deo,
          et,
          hMap,
          wbits,
          wbits16,
          hTree,
          ln,
          lc,
          clen,
          wfblk,
          wblk,
          shft,
          slc,
          dflt,
          dopt,
          deflateSync,
          pbf,
        ];
      };
      gze = function () {
        return [gzh, gzhl, wbytes, crc, crct];
      };
      guze = function () {
        return [gzs, gzl];
      };
      zle = function () {
        return [zlh, wbytes, adler];
      };
      zule = function () {
        return [zls];
      };
      pbf = function (msg) {
        return postMessage(msg, [msg.buffer]);
      };
      gopt = function (o) {
        return (
          o && {
            out: o.size && new u8(o.size),
            dictionary: o.dictionary,
          }
        );
      };
      cbify = function (dat, opts, fns, exec, id, cb) {
        var w = wrkr(fns, "onmessage=$x$", exec, id, function (err2, dat2) {
          w.terminate();
          cb(err2, dat2);
        });
        w.postMessage([dat, opts], opts.consume ? [dat.buffer] : []);
        return function () {
          w.terminate();
        };
      };
      astrmify = function (fns, strm, opts, mkstrm, id, flush, ext) {
        var t = 0;
        var w = wrkr(
          fns,
          // unfortunately necessary to avoid minifier mangling $x$
          "var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",
          mkstrm,
          id,
          function (e, dat) {
            if (!strm.ondata) err(5);
            if (e) (w.terminate(), strm.ondata(e, null, null));
            else if (!Array.isArray(dat)) ext(dat);
            else if (dat.length == 1) {
              strm.queuedSize -= dat[0];
              if (strm.ondrain) strm.ondrain(dat[0]);
              if (t == 3 && !strm.queuedSize) w.terminate();
            } else {
              if (dat[1]) t |= 2;
              strm.ondata(e, dat[0], dat[1]);
            }
          },
        );
        w.postMessage(opts);
        strm.queuedSize = 0;
        strm.push = function (d, f) {
          if (!strm.ondata) err(5);
          if (t) strm.ondata(err(4, 0, 1), null, null);
          strm.queuedSize += d.length;
          if (f) t |= 1;
          w.postMessage(
            [d, f],
            Object.prototype.toString.call(d.buffer) == "[object ArrayBuffer]"
              ? [d.buffer]
              : [],
          );
        };
        strm.terminate = function () {
          w.terminate();
        };
        if (flush) {
          strm.flush = function (sync) {
            w.postMessage([0, sync]);
          };
        }
      };
      b2 = function (d, b) {
        return d[b] | (d[b + 1] << 8);
      };
      b4 = function (d, b) {
        return (
          (d[b] | (d[b + 1] << 8) | (d[b + 2] << 16) | (d[b + 3] << 24)) >>> 0
        );
      };
      b8 = function (d, b) {
        return b4(d, b) + b4(d, b + 4) * 4294967296;
      };
      wbytes = function (d, b, v) {
        for (; v; ++b) ((d[b] = v), (v >>>= 8));
      };
      wbytes8 = function (d, b, v) {
        for (; v; ++b) ((v -= d[b] = v % 256), (v /= 256));
      };
      gzh = function (c, o) {
        var fn = o.filename;
        ((c[0] = 31),
          (c[1] = 139),
          (c[2] = 8),
          (c[8] = o.level < 2 ? 4 : o.level == 9 ? 2 : 0),
          (c[9] = 3));
        if (o.mtime != 0)
          wbytes(c, 4, Math.floor(new Date(o.mtime || Date.now()) / 1e3));
        if (fn) {
          c[3] = 8;
          for (var i2 = 0; i2 <= fn.length; ++i2)
            c[i2 + 10] = fn.charCodeAt(i2);
        }
      };
      gzs = function (d) {
        if (d[0] != 31 || d[1] != 139 || d[2] != 8) err(6, "invalid gzip data");
        var flg = d[3];
        var st = 10;
        if (flg & 4) st += (d[10] | (d[11] << 8)) + 2;
        for (
          var zs = ((flg >> 3) & 1) + ((flg >> 4) & 1);
          zs > 0;
          zs -= !d[st++]
        );
        return st + (flg & 2);
      };
      gzl = function (d) {
        var l = d.length;
        return (
          (d[l - 4] | (d[l - 3] << 8) | (d[l - 2] << 16) | (d[l - 1] << 24)) >>>
          0
        );
      };
      gzhl = function (o) {
        return 10 + (o.filename ? o.filename.length + 1 : 0);
      };
      zlh = function (c, o) {
        var lv = o.level,
          fl2 = lv == 0 ? 0 : lv < 6 ? 1 : lv == 9 ? 3 : 2;
        ((c[0] = 120), (c[1] = (fl2 << 6) | (o.dictionary && 32)));
        c[1] |= 31 - (((c[0] << 8) | c[1]) % 31);
        if (o.dictionary) {
          var h = adler();
          h.p(o.dictionary);
          wbytes(c, 2, h.d());
        }
      };
      zls = function (d, dict) {
        if ((d[0] & 15) != 8 || d[0] >> 4 > 7 || ((d[0] << 8) | d[1]) % 31)
          err(6, "invalid zlib data");
        if (((d[1] >> 5) & 1) == +!dict)
          err(
            6,
            "invalid zlib data: " +
              (d[1] & 32 ? "need" : "unexpected") +
              " dictionary",
          );
        return ((d[1] >> 3) & 4) + 2;
      };
      Deflate = /* @__PURE__ */ (function () {
        function Deflate2(opts, cb) {
          if (typeof opts == "function") ((cb = opts), (opts = {}));
          this.ondata = cb;
          this.o = opts || {};
          this.s = { l: 0, z: 0 };
          this.b = new u8(98304);
          if (this.o.dictionary) {
            var dict = this.o.dictionary.subarray(-32768);
            this.b.set(dict);
            this.s.z = this.s.w = dict.length;
          }
        }
        Deflate2.prototype.p = function (c, f) {
          this.ondata(dopt(c, this.o, 0, 0, this.s), f);
        };
        Deflate2.prototype.push = function (chunk, final) {
          if (!this.ondata) err(5);
          if (this.s.l) err(4);
          var endLen = chunk.length + this.s.z;
          if (endLen > this.b.length) {
            if (endLen > 2 * this.b.length - 32768) {
              var newBuf = new u8(endLen & -32768);
              newBuf.set(this.b.subarray(0, this.s.z));
              this.b = newBuf;
            }
            var split = this.b.length - this.s.z;
            this.b.set(chunk.subarray(0, split), this.s.z);
            this.s.z = this.b.length;
            this.p(this.b, false);
            this.b.set(this.b.subarray(-32768));
            this.b.set(chunk.subarray(split), 32768);
            this.s.z = chunk.length - split + 32768;
            ((this.s.i = 32766), (this.s.w = 32768));
          } else {
            this.b.set(chunk, this.s.z);
            this.s.z += chunk.length;
          }
          this.s.l = final & 1;
          if (this.s.z > this.s.w + 8191 || final) {
            this.p(this.b, final || false);
            ((this.s.w = this.s.i), (this.s.i -= 2));
          }
          if (final) {
            this.s = this.o = { l: 1 };
            this.b = et;
          }
        };
        Deflate2.prototype.flush = function (sync) {
          if (!this.ondata) err(5);
          if (this.s.l) err(4);
          this.p(this.b, false);
          ((this.s.w = this.s.i), (this.s.i -= 2));
          if (sync) {
            var c = new u8(6);
            c[0] = this.s.r >> 3;
            var ep = wfblk(c, (this.s.r & 7) + 1, et);
            this.s.r = 0;
            this.ondata(c.subarray(0, ep >> 3), false);
          }
        };
        return Deflate2;
      })();
      AsyncDeflate = /* @__PURE__ */ (function () {
        function AsyncDeflate2(opts, cb) {
          astrmify(
            [
              bDflt,
              function () {
                return [Deflate];
              },
            ],
            this,
            StrmOpt.call(this, opts, cb),
            function (o) {
              return new Deflate(o);
            },
            6,
            1,
          );
        }
        return AsyncDeflate2;
      })();
      Inflate = /* @__PURE__ */ (function () {
        function Inflate2(opts, cb) {
          if (typeof opts == "function") ((cb = opts), (opts = {}));
          this.ondata = cb;
          var dict =
            opts && opts.dictionary && opts.dictionary.subarray(-32768);
          this.s = { i: 0, b: dict ? dict.length : 0 };
          this.o = new u8(32768);
          this.p = new u8(0);
          if (dict) this.o.set(dict);
        }
        Inflate2.prototype.e = function (c) {
          if (!this.ondata) err(5);
          if (this.d) err(4);
          if (!this.p.length) this.p = c;
          else if (c.length) {
            var n = new u8(this.p.length + c.length);
            (n.set(this.p), n.set(c, this.p.length), (this.p = n));
          }
        };
        Inflate2.prototype.c = function (final) {
          this.s.i = +(this.d = final || false);
          var bts = this.s.b;
          var dt = inflt(this.p, this.s, this.o);
          this.ondata(slc(dt, bts, this.s.b), this.d);
          this.o = new u8(dt.buffer, dt.byteOffset);
          if (this.s.b > 262144) {
            var w = this.o.subarray(this.s.b - 32768, this.s.b);
            if (this.o.length > 1048575) this.o = new u8(524288);
            (this.o.set(w), (this.s.b = 32768));
          }
          ((this.p = slc(this.p, (this.s.p / 8) | 0)), (this.s.p &= 7));
        };
        Inflate2.prototype.push = function (chunk, final) {
          (this.e(chunk), this.c(final));
        };
        return Inflate2;
      })();
      AsyncInflate = /* @__PURE__ */ (function () {
        function AsyncInflate2(opts, cb) {
          astrmify(
            [
              bInflt,
              function () {
                return [Inflate];
              },
            ],
            this,
            StrmOpt.call(this, opts, cb),
            function (o) {
              return new Inflate(o);
            },
            7,
            0,
          );
        }
        return AsyncInflate2;
      })();
      Gzip = /* @__PURE__ */ (function () {
        function Gzip2(opts, cb) {
          this.c = crc();
          this.l = 0;
          this.v = 1;
          Deflate.call(this, opts, cb);
        }
        Gzip2.prototype.push = function (chunk, final) {
          this.c.p(chunk);
          this.l += chunk.length;
          Deflate.prototype.push.call(this, chunk, final);
        };
        Gzip2.prototype.p = function (c, f) {
          var raw = dopt(c, this.o, this.v && gzhl(this.o), f && 8, this.s);
          if (this.v) (gzh(raw, this.o), (this.v = 0));
          if (f)
            (wbytes(raw, raw.length - 8, this.c.d()),
              wbytes(raw, raw.length - 4, this.l));
          this.ondata(raw, f);
        };
        Gzip2.prototype.flush = function (sync) {
          Deflate.prototype.flush.call(this, sync);
        };
        return Gzip2;
      })();
      AsyncGzip = /* @__PURE__ */ (function () {
        function AsyncGzip2(opts, cb) {
          astrmify(
            [
              bDflt,
              gze,
              function () {
                return [Deflate, Gzip];
              },
            ],
            this,
            StrmOpt.call(this, opts, cb),
            function (o) {
              return new Gzip(o);
            },
            8,
            1,
          );
        }
        return AsyncGzip2;
      })();
      Gunzip = /* @__PURE__ */ (function () {
        function Gunzip2(opts, cb) {
          this.v = 1;
          this.r = 0;
          Inflate.call(this, opts, cb);
        }
        Gunzip2.prototype.push = function (chunk, final) {
          for (;;) {
            Inflate.prototype.e.call(this, chunk);
            this.r += chunk.length;
            if (this.v) {
              var p = this.p.subarray(this.v - 1);
              var s = p.length > 3 ? gzs(p) : 4;
              if (s > p.length) {
                if (!final) return;
              } else if (this.v > 1 && this.onmember) {
                this.onmember(this.r - p.length);
              }
              ((this.p = p.subarray(s)), (this.v = 0));
            }
            Inflate.prototype.c.call(this, 0);
            if (!this.s.f || this.s.l) break;
            this.v = shft(this.s.p) + 9;
            this.s = { i: 0 };
            this.o = new u8(0);
            chunk = new u8(0);
          }
          if (final) {
            Inflate.prototype.c.call(this, final);
          }
        };
        return Gunzip2;
      })();
      AsyncGunzip = /* @__PURE__ */ (function () {
        function AsyncGunzip2(opts, cb) {
          var _this = this;
          astrmify(
            [
              bInflt,
              guze,
              function () {
                return [Inflate, Gunzip];
              },
            ],
            this,
            StrmOpt.call(this, opts, cb),
            function (o) {
              var strm = new Gunzip(o);
              strm.onmember = function (offset) {
                return postMessage(offset);
              };
              return strm;
            },
            9,
            0,
            function (offset) {
              return _this.onmember && _this.onmember(offset);
            },
          );
        }
        return AsyncGunzip2;
      })();
      Zlib = /* @__PURE__ */ (function () {
        function Zlib2(opts, cb) {
          this.c = adler();
          this.v = 1;
          Deflate.call(this, opts, cb);
        }
        Zlib2.prototype.push = function (chunk, final) {
          this.c.p(chunk);
          Deflate.prototype.push.call(this, chunk, final);
        };
        Zlib2.prototype.p = function (c, f) {
          var raw = dopt(
            c,
            this.o,
            this.v && (this.o.dictionary ? 6 : 2),
            f && 4,
            this.s,
          );
          if (this.v) (zlh(raw, this.o), (this.v = 0));
          if (f) wbytes(raw, raw.length - 4, this.c.d());
          this.ondata(raw, f);
        };
        Zlib2.prototype.flush = function (sync) {
          Deflate.prototype.flush.call(this, sync);
        };
        return Zlib2;
      })();
      AsyncZlib = /* @__PURE__ */ (function () {
        function AsyncZlib2(opts, cb) {
          astrmify(
            [
              bDflt,
              zle,
              function () {
                return [Deflate, Zlib];
              },
            ],
            this,
            StrmOpt.call(this, opts, cb),
            function (o) {
              return new Zlib(o);
            },
            10,
            1,
          );
        }
        return AsyncZlib2;
      })();
      Unzlib = /* @__PURE__ */ (function () {
        function Unzlib2(opts, cb) {
          Inflate.call(this, opts, cb);
          this.v = opts && opts.dictionary ? 2 : 1;
        }
        Unzlib2.prototype.push = function (chunk, final) {
          Inflate.prototype.e.call(this, chunk);
          if (this.v) {
            if (this.p.length < 6 && !final) return;
            ((this.p = this.p.subarray(zls(this.p, this.v - 1))), (this.v = 0));
          }
          if (final) {
            if (this.p.length < 4) err(6, "invalid zlib data");
            this.p = this.p.subarray(0, -4);
          }
          Inflate.prototype.c.call(this, final);
        };
        return Unzlib2;
      })();
      AsyncUnzlib = /* @__PURE__ */ (function () {
        function AsyncUnzlib2(opts, cb) {
          astrmify(
            [
              bInflt,
              zule,
              function () {
                return [Inflate, Unzlib];
              },
            ],
            this,
            StrmOpt.call(this, opts, cb),
            function (o) {
              return new Unzlib(o);
            },
            11,
            0,
          );
        }
        return AsyncUnzlib2;
      })();
      Decompress = /* @__PURE__ */ (function () {
        function Decompress2(opts, cb) {
          this.o = StrmOpt.call(this, opts, cb) || {};
          this.G = Gunzip;
          this.I = Inflate;
          this.Z = Unzlib;
        }
        Decompress2.prototype.i = function () {
          var _this = this;
          this.s.ondata = function (dat, final) {
            _this.ondata(dat, final);
          };
        };
        Decompress2.prototype.push = function (chunk, final) {
          if (!this.ondata) err(5);
          if (!this.s) {
            if (this.p && this.p.length) {
              var n = new u8(this.p.length + chunk.length);
              (n.set(this.p), n.set(chunk, this.p.length));
              this.p = n;
            } else this.p = chunk;
            if (this.p.length > 2 || final) {
              this.s =
                this.p[0] == 31 && this.p[1] == 139 && this.p[2] == 8
                  ? new this.G(this.o)
                  : (this.p[0] & 15) != 8 ||
                      this.p[0] >> 4 > 7 ||
                      ((this.p[0] << 8) | this.p[1]) % 31
                    ? new this.I(this.o)
                    : new this.Z(this.o);
              this.i();
              this.s.push(this.p, final);
              this.p = null;
            }
          } else this.s.push(chunk, final);
        };
        return Decompress2;
      })();
      AsyncDecompress = /* @__PURE__ */ (function () {
        function AsyncDecompress2(opts, cb) {
          Decompress.call(this, opts, cb);
          this.queuedSize = 0;
          this.G = AsyncGunzip;
          this.I = AsyncInflate;
          this.Z = AsyncUnzlib;
        }
        AsyncDecompress2.prototype.i = function () {
          var _this = this;
          this.s.ondata = function (err2, dat, final) {
            _this.ondata(err2, dat, final);
          };
          this.s.ondrain = function (size) {
            _this.queuedSize -= size;
            if (_this.ondrain) _this.ondrain(size);
          };
        };
        AsyncDecompress2.prototype.push = function (chunk, final) {
          this.queuedSize += chunk.length;
          Decompress.prototype.push.call(this, chunk, final);
        };
        return AsyncDecompress2;
      })();
      fltn = function (d, p, t, o) {
        for (var k in d) {
          var val = d[k],
            n = p + k,
            op = o;
          if (Array.isArray(val)) ((op = mrg(o, val[1])), (val = val[0]));
          if (ArrayBuffer.isView(val)) t[n] = [val, op];
          else {
            t[(n += "/")] = [new u8(0), op];
            fltn(val, n, t, o);
          }
        }
      };
      te =
        typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
      td =
        typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
      tds = 0;
      try {
        td.decode(et, { stream: true });
        tds = 1;
      } catch (e) {}
      dutf8 = function (d) {
        for (var r = "", i2 = 0; ;) {
          var c = d[i2++];
          var eb = (c > 127) + (c > 223) + (c > 239);
          if (i2 + eb > d.length) return { s: r, r: slc(d, i2 - 1) };
          if (!eb) r += String.fromCharCode(c);
          else if (eb == 3) {
            ((c =
              (((c & 15) << 18) |
                ((d[i2++] & 63) << 12) |
                ((d[i2++] & 63) << 6) |
                (d[i2++] & 63)) -
              65536),
              (r += String.fromCharCode(
                55296 | (c >> 10),
                56320 | (c & 1023),
              )));
          } else if (eb & 1)
            r += String.fromCharCode(((c & 31) << 6) | (d[i2++] & 63));
          else
            r += String.fromCharCode(
              ((c & 15) << 12) | ((d[i2++] & 63) << 6) | (d[i2++] & 63),
            );
        }
      };
      DecodeUTF8 = /* @__PURE__ */ (function () {
        function DecodeUTF82(cb) {
          this.ondata = cb;
          if (tds) this.t = new TextDecoder();
          else this.p = et;
        }
        DecodeUTF82.prototype.push = function (chunk, final) {
          if (!this.ondata) err(5);
          final = !!final;
          if (this.t) {
            this.ondata(this.t.decode(chunk, { stream: true }), final);
            if (final) {
              if (this.t.decode().length) err(8);
              this.t = null;
            }
            return;
          }
          if (!this.p) err(4);
          var dat = new u8(this.p.length + chunk.length);
          dat.set(this.p);
          dat.set(chunk, this.p.length);
          var _a2 = dutf8(dat),
            s = _a2.s,
            r = _a2.r;
          if (final) {
            if (r.length) err(8);
            this.p = null;
          } else this.p = r;
          this.ondata(s, final);
        };
        return DecodeUTF82;
      })();
      EncodeUTF8 = /* @__PURE__ */ (function () {
        function EncodeUTF82(cb) {
          this.ondata = cb;
          this.p = "";
        }
        EncodeUTF82.prototype.push = function (chunk, final) {
          if (!this.ondata) err(5);
          if (this.d) err(4);
          chunk = this.p + chunk;
          if (chunk && !final) {
            var end =
              chunk.length -
              ((chunk.charCodeAt(chunk.length - 1) & 64512) == 55296);
            this.p = chunk.slice(end);
            chunk = chunk.slice(0, end);
          }
          this.ondata(strToU8(chunk), (this.d = final || false));
        };
        return EncodeUTF82;
      })();
      dbf = function (l) {
        return l == 1 ? 3 : l < 6 ? 2 : l == 9 ? 1 : 0;
      };
      slzh = function (d, b) {
        return b + 30 + b2(d, b + 26) + b2(d, b + 28);
      };
      dzs = function (d, u, c) {
        return u ? strFromU8(d) : c ? c(d) : strFromU8(d, true);
      };
      rzd = function (e) {
        return new Date(
          (e >> 25) + 1980,
          ((e >> 21) & 15) - 1,
          (e >> 16) & 31,
          (e >> 11) & 31,
          (e >> 5) & 63,
          (e & 31) << 1,
        );
      };
      zh = function (d, b, c) {
        var fnl = b2(d, b + 28),
          efl = b2(d, b + 30),
          fn = dzs(d.subarray(b + 46, b + 46 + fnl), b2(d, b + 8) & 2048, c),
          es = b + 46 + fnl;
        var _a2 = z64hs(
            d,
            es,
            efl,
            b4(d, b + 20),
            b4(d, b + 24),
            b4(d, b + 42),
          ),
          sc = _a2[0],
          su = _a2[1],
          off = _a2[2];
        return [
          b2(d, b + 10),
          rzd(b4(d, b + 12)),
          sc,
          su,
          fn,
          es + efl + b2(d, b + 32),
          b4(d, b + 38),
          off,
        ];
      };
      z64hs = function (d, b, l, sc, su, off) {
        var nsc = sc == 4294967295,
          nsu = su == 4294967295,
          noff = off == 4294967295,
          e = b + l;
        var nf = nsc + nsu + noff;
        if (nf) {
          for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
            if (b2(d, b) == 1) {
              return [
                nsc ? b8(d, b + 4 + 8 * nsu) : sc,
                nsu ? b8(d, b + 4) : su,
                noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
                1,
              ];
            }
          }
        }
        return [sc, su, off, 0];
      };
      exfl = function (ex) {
        var le = 0;
        if (ex) {
          for (var k in ex) {
            var l = ex[k].length;
            le += l + 4;
          }
        }
        if (le > 65535) err(9);
        return le;
      };
      z64es = function (su, sc, lh) {
        return Math.max(su, sc, lh) > 4294967295 ? (lh < 0 ? 20 : 28) : 0;
      };
      wzh = function (d, b, f, fn, u, c, ce, co) {
        var fl2 = fn.length,
          col = co && co.length;
        var ex = f.extra,
          su = f.size;
        if (ex && ex[1]) err(9);
        (wbytes(d, b, ce >= 0 ? 33639248 : 67324752), (b += 4));
        if (ce >= 0) ((d[b++] = 20), (d[b++] = f.os));
        ((d[b] = 20), (b += 2));
        ((d[b++] = (f.flag << 1) | (c < 0 && 8)), (d[b++] = u && 8));
        ((d[b++] = f.compression), (d[b++] = f.compression >> 8));
        var dt = new Date(f.mtime == null ? Date.now() : f.mtime),
          y = dt.getFullYear() - 1980;
        if (y < 0 || y > 119) err(10);
        (wbytes(
          d,
          b,
          (y << 25) |
            ((dt.getMonth() + 1) << 21) |
            (dt.getDate() << 16) |
            (dt.getHours() << 11) |
            (dt.getMinutes() << 5) |
            (dt.getSeconds() >> 1),
        ),
          (b += 4));
        if (c >= 0) {
          var z64s = z64es(su, c, ce);
          if (z64s) {
            var z64e = new u8(z64s - 4);
            ex = mrg(ex || {}, { 1: z64e });
            wbytes8(z64e, 0, su);
            wbytes8(z64e, 8, c);
            if (ce >= 0) {
              wbytes8(z64e, 16, ce);
              ce = 4294967295;
            }
            su = c = 4294967295;
          }
          wbytes(d, b, f.crc);
          wbytes(d, b + 4, c);
          wbytes(d, b + 8, su);
        }
        wbytes(d, b + 12, fl2);
        (wbytes(d, b + 14, exfl(ex)), (b += 16));
        if (ce >= 0) {
          wbytes(d, b, col);
          wbytes(d, b + 6, f.attrs);
          (wbytes(d, b + 10, ce), (b += 14));
        }
        d.set(fn, b);
        b += fl2;
        for (var k in ex) {
          var exf = ex[k],
            l = exf.length;
          wbytes(d, b, +k);
          wbytes(d, b + 2, l);
          (d.set(exf, b + 4), (b += 4 + l));
        }
        if (col) (d.set(co, b), (b += col));
        return b;
      };
      zfl = function (c, e) {
        return c > 65535 || e > 4294967295 ? 98 : 22;
      };
      wzf = function (o, b, p, c, d, e) {
        if (c > 65535 || e > 4294967295) {
          wbytes(o, b, 101075792);
          o[b + 4] = 44;
          o[b + 12] = o[b + 14] = 45;
          wbytes8(o, b + 24, c);
          wbytes8(o, b + 32, c);
          wbytes8(o, b + 40, d);
          wbytes8(o, b + 48, e);
          wbytes(o, b + 56, 117853008);
          wbytes8(o, b + 64, b + p);
          o[b + 72] = 1;
          ((c = 65535), (d = e = 4294967295), (b += 76));
        }
        wbytes(o, b, 101010256);
        wbytes(o, b + 8, c);
        wbytes(o, b + 10, c);
        wbytes(o, b + 12, d);
        wbytes(o, b + 16, e);
      };
      ZipPassThrough = /* @__PURE__ */ (function () {
        function ZipPassThrough2(filename) {
          this.filename = filename;
          this.c = crc();
          this.size = 0;
          this.compression = 0;
        }
        ZipPassThrough2.prototype.process = function (chunk, final) {
          this.ondata(null, chunk, final);
        };
        ZipPassThrough2.prototype.push = function (chunk, final) {
          if (!this.ondata) err(5);
          this.c.p(chunk);
          this.size += chunk.length;
          if (final) this.crc = this.c.d();
          this.process(chunk, final || false);
        };
        return ZipPassThrough2;
      })();
      ZipDeflate = /* @__PURE__ */ (function () {
        function ZipDeflate2(filename, opts) {
          var _this = this;
          if (!opts) opts = {};
          ZipPassThrough.call(this, filename);
          this.d = new Deflate(opts, function (dat, final) {
            _this.ondata(null, dat, final);
          });
          this.compression = 8;
          this.flag = dbf(opts.level);
        }
        ZipDeflate2.prototype.process = function (chunk, final) {
          try {
            this.d.push(chunk, final);
          } catch (e) {
            this.ondata(e, null, null);
          }
        };
        ZipDeflate2.prototype.push = function (chunk, final) {
          ZipPassThrough.prototype.push.call(this, chunk, final);
        };
        return ZipDeflate2;
      })();
      AsyncZipDeflate = /* @__PURE__ */ (function () {
        function AsyncZipDeflate2(filename, opts) {
          var _this = this;
          if (!opts) opts = {};
          ZipPassThrough.call(this, filename);
          this.d = new AsyncDeflate(opts, function (err2, dat, final) {
            _this.ondata(err2, dat, final);
          });
          this.compression = 8;
          this.flag = dbf(opts.level);
          this.terminate = this.d.terminate;
        }
        AsyncZipDeflate2.prototype.process = function (chunk, final) {
          this.d.push(chunk, final);
        };
        AsyncZipDeflate2.prototype.push = function (chunk, final) {
          ZipPassThrough.prototype.push.call(this, chunk, final);
        };
        return AsyncZipDeflate2;
      })();
      Zip = /* @__PURE__ */ (function () {
        function Zip2(cb) {
          this.ondata = cb;
          this.u = [];
          this.d = 1;
        }
        Zip2.prototype.add = function (file) {
          var _this = this;
          if (!this.ondata) err(5);
          try {
            if (this.d & 2) err(4 + (this.d & 1) * 8);
            var f = strToU8(file.filename),
              fl_1 = f.length;
            var com = file.comment,
              o = com && strToU8(com),
              ol = o ? o.length : 0;
            var u = fl_1 != file.filename.length || (o && com.length != ol);
            var hl_1 = fl_1 + exfl(file.extra) + 30;
            if (fl_1 > 65535) err(11);
            if (ol > 65535) err(15);
            var header = new u8(hl_1);
            wzh(header, 0, file, f, u, -1, -1);
            var chks_1 = [header];
            var pAll_1 = function () {
              for (var _i = 0, chks_2 = chks_1; _i < chks_2.length; _i++) {
                var chk = chks_2[_i];
                _this.ondata(null, chk, false);
              }
              chks_1 = [];
            };
            var tr_1 = this.d;
            this.d = 0;
            var ind_1 = this.u.length;
            var uf_1 = mrg(file, {
              f,
              u,
              o,
              t: function () {
                if (file.terminate) file.terminate();
              },
              r: function () {
                pAll_1();
                if (tr_1) {
                  var nxt = _this.u[ind_1 + 1];
                  if (nxt) mt(nxt.r);
                  else _this.d = 1;
                }
                tr_1 = 1;
              },
            });
            var cl_1 = 0;
            file.ondata = function (err2, dat, final) {
              if (err2) {
                _this.ondata(err2, dat, final);
                _this.terminate();
              } else {
                cl_1 += dat.length;
                chks_1.push(dat);
                if (final) {
                  var z64 = Math.max(cl_1, file.size) > 4294967295;
                  var dd = new u8(z64 ? 24 : 16);
                  wbytes(dd, 0, 134695760);
                  wbytes(dd, 4, file.crc);
                  wbytes8(dd, 8, cl_1);
                  wbytes8(dd, z64 ? 16 : 12, file.size);
                  chks_1.push(dd);
                  ((uf_1.c = cl_1),
                    (uf_1.b = hl_1 + cl_1 + dd.length),
                    (uf_1.crc = file.crc),
                    (uf_1.size = file.size));
                  if (tr_1) uf_1.r();
                  tr_1 = 1;
                } else if (tr_1) pAll_1();
              }
            };
            this.u.push(uf_1);
          } catch (e) {
            this.ondata(e, null, null);
          }
        };
        Zip2.prototype.end = function () {
          var _this = this;
          if (this.d & 2) {
            this.ondata(err(4 + (this.d & 1) * 8, 0, 1), null, null);
            return;
          }
          if (this.d) this.e();
          else
            this.u.push({
              r: function () {
                if (!(_this.d & 1)) return;
                _this.u.splice(-1, 1);
                _this.e();
              },
              t: function () {},
            });
          this.d = 3;
        };
        Zip2.prototype.e = function () {
          var bt = 0,
            l = 0,
            tl = 0,
            p = 0;
          for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
            var f = _a2[_i];
            ((tl +=
              46 +
              f.f.length +
              exfl(f.extra) +
              z64es(f.size, f.c, p) +
              (f.o ? f.o.length : 0)),
              (p += f.b));
          }
          var out = new u8(tl + zfl(this.u.length, p));
          for (var _b2 = 0, _c = this.u; _b2 < _c.length; _b2++) {
            var f = _c[_b2];
            ((bt = wzh(out, bt, f, f.f, f.u, f.c, l, f.o)), (l += f.b));
          }
          wzf(out, bt, p, this.u.length, tl, l);
          this.ondata(null, out, true);
          this.d = 2;
        };
        Zip2.prototype.terminate = function () {
          for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
            var f = _a2[_i];
            f.t();
          }
          this.d = 2;
        };
        return Zip2;
      })();
      UnzipPassThrough = /* @__PURE__ */ (function () {
        function UnzipPassThrough2() {}
        UnzipPassThrough2.prototype.push = function (chunk, final) {
          this.ondata(null, chunk, final);
        };
        UnzipPassThrough2.compression = 0;
        return UnzipPassThrough2;
      })();
      UnzipInflate = /* @__PURE__ */ (function () {
        function UnzipInflate2() {
          var _this = this;
          this.i = new Inflate(function (dat, final) {
            _this.ondata(null, dat, final);
          });
        }
        UnzipInflate2.prototype.push = function (chunk, final) {
          try {
            this.i.push(chunk, final);
          } catch (e) {
            this.ondata(e, null, null);
          }
        };
        UnzipInflate2.compression = 8;
        return UnzipInflate2;
      })();
      AsyncUnzipInflate = /* @__PURE__ */ (function () {
        function AsyncUnzipInflate2(_, sz) {
          var _this = this;
          if (sz < 32e4) {
            this.i = new Inflate(function (dat, final) {
              _this.ondata(null, dat, final);
            });
          } else {
            this.i = new AsyncInflate(function (err2, dat, final) {
              _this.ondata(err2, dat, final);
            });
            this.terminate = this.i.terminate;
          }
        }
        AsyncUnzipInflate2.prototype.push = function (chunk, final) {
          if (this.i.terminate) chunk = slc(chunk, 0);
          try {
            this.i.push(chunk, final);
          } catch (e) {
            this.ondata(e, null, null);
          }
        };
        AsyncUnzipInflate2.compression = 8;
        return AsyncUnzipInflate2;
      })();
      Unzip = /* @__PURE__ */ (function () {
        function Unzip2(cb) {
          this.onfile = cb;
          this.k = [[]];
          this.o = {
            0: UnzipPassThrough,
          };
          this.c = 0;
          this.p = et;
        }
        Unzip2.prototype.push = function (chunk, final) {
          var _this = this;
          if (!this.onfile) err(5);
          if (!this.p) err(4);
          for (;;) {
            if (this.c > 0) {
              var len = Math.min(this.c, chunk.length);
              var toAdd = chunk.subarray(0, len);
              this.c -= len;
              if (this.d) this.d.push(toAdd, !this.c);
              else this.k[0].push(toAdd);
              chunk = chunk.subarray(len);
              if (!chunk.length) break;
            } else {
              var f = 0,
                i2 = 0,
                is = void 0,
                buf = void 0;
              if (!this.p.length) buf = chunk;
              else if (!chunk.length) buf = this.p;
              else {
                buf = new u8(this.p.length + chunk.length);
                (buf.set(this.p), buf.set(chunk, this.p.length));
              }
              var l = buf.length,
                oc = this.c,
                add = oc && this.d;
              var _loop_2 = function () {
                var sig = b4(buf, i2);
                if (sig == 67324752) {
                  ((f = 1), (is = i2));
                  this_1.d = null;
                  this_1.c = 0;
                  var bf = b2(buf, i2 + 6),
                    cmp_1 = b2(buf, i2 + 8),
                    u = bf & 2048,
                    dd = bf & 8,
                    fnl = b2(buf, i2 + 26),
                    es = b2(buf, i2 + 28);
                  if (l > i2 + 30 + fnl + es) {
                    var chks_3 = [];
                    this_1.k[1] = this_1.k[0];
                    this_1.k[0] = chks_3;
                    f = 2;
                    var mtm = rzd(b4(buf, i2 + 10)),
                      lsc = b4(buf, i2 + 18),
                      lsu = b4(buf, i2 + 22);
                    var fn_1 = dzs(
                      buf.subarray(i2 + 30, (i2 += 30 + fnl)),
                      u,
                      this_1.filenameDecoder,
                    );
                    var _a2 = z64hs(buf, i2, es, lsc, lsu, 0),
                      sc_1 = _a2[0],
                      su_1 = _a2[1],
                      z64 = _a2[3];
                    if (dd) sc_1 = -1 - z64;
                    i2 += es;
                    this_1.c = sc_1;
                    var d_1;
                    var file_1 = {
                      name: fn_1,
                      compression: cmp_1,
                      mtime: mtm,
                      start: function () {
                        if (!file_1.ondata) err(5);
                        if (!sc_1) file_1.ondata(null, et, true);
                        else {
                          var ctr = _this.o[cmp_1];
                          if (!ctr)
                            file_1.ondata(
                              err(14, "unknown compression type " + cmp_1, 1),
                              null,
                              null,
                            );
                          d_1 =
                            sc_1 < 0
                              ? new ctr(fn_1)
                              : new ctr(fn_1, sc_1, su_1);
                          d_1.ondata = function (err2, dat3, final2) {
                            file_1.ondata(err2, dat3, final2);
                          };
                          for (
                            var _i = 0, chks_4 = chks_3;
                            _i < chks_4.length;
                            _i++
                          ) {
                            var dat2 = chks_4[_i];
                            d_1.push(dat2, false);
                          }
                          if (_this.k[0] == chks_3 && _this.c) _this.d = d_1;
                          else d_1.push(et, true);
                        }
                      },
                      terminate: function () {
                        if (d_1 && d_1.terminate) d_1.terminate();
                      },
                    };
                    if (sc_1 >= 0)
                      ((file_1.size = sc_1), (file_1.originalSize = su_1));
                    this_1.onfile(file_1);
                  }
                  return "break";
                } else if (oc) {
                  if (sig == 134695760) {
                    ((is = i2 += 12 + (oc == -2 && 8)),
                      (f = 3),
                      (this_1.c = 0));
                    return "break";
                  } else if (sig == 33639248) {
                    ((is = i2), (f = 3), (this_1.c = 0));
                    return "break";
                  }
                }
              };
              var this_1 = this;
              for (; i2 < l - 4; ++i2) {
                var state_1 = _loop_2();
                if (state_1 === "break") break;
              }
              this.p = et;
              if (oc < 0) {
                var dat = f
                  ? buf.subarray(
                      0,
                      is -
                        12 -
                        (oc == -2 && 8) -
                        (b4(buf, is - 16) == 134695760 && 4),
                    )
                  : buf.subarray(0, i2);
                if (add) add.push(dat, !!f);
                else this.k[+(f == 2)].push(dat);
              }
              chunk = buf.subarray(i2);
              if (f < 2) {
                this.p = chunk;
                break;
              }
            }
          }
          if (final) {
            if (this.c) err(13);
            this.p = null;
          }
        };
        Unzip2.prototype.register = function (decoder) {
          this.o[decoder.compression] = decoder;
        };
        return Unzip2;
      })();
      mt =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof setTimeout == "function"
            ? setTimeout
            : function (fn) {
                fn();
              };
    },
  });

  // src/i18n/locales.ts
  var locales = {
    en: { label: "English", hreflang: "en" },
    "zh-hans": { label: "\u7B80\u4F53\u4E2D\u6587", hreflang: "zh-Hans" },
    hi: { label: "\u0939\u093F\u0928\u094D\u0926\u0940", hreflang: "hi" },
    es: { label: "Espa\xF1ol", hreflang: "es" },
    ar: {
      label:
        "\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0641\u0635\u062D\u0649",
      hreflang: "ar",
      rtl: true,
    },
    fr: { label: "Fran\xE7ais", hreflang: "fr" },
    bn: { label: "\u09AC\u09BE\u0982\u09B2\u09BE", hreflang: "bn" },
    pt: { label: "Portugu\xEAs", hreflang: "pt" },
    id: { label: "Bahasa Indonesia", hreflang: "id" },
    ur: { label: "\u0627\u0631\u062F\u0648", hreflang: "ur", rtl: true },
    ru: { label: "\u0420\u0443\u0441\u0441\u043A\u0438\u0439", hreflang: "ru" },
    de: { label: "Deutsch", hreflang: "de" },
    ja: { label: "\u65E5\u672C\u8A9E", hreflang: "ja" },
    pcm: { label: "Naij\xE1", hreflang: null },
    "ar-eg": {
      label:
        "\u0627\u0644\u0639\u0631\u0628\u064A\u0629 \u0627\u0644\u0645\u0635\u0631\u064A\u0629",
      hreflang: "ar-EG",
      rtl: true,
    },
  };
  var localeIds = Object.keys(locales);
  var sentenceGap = (language) => (/^(zh|ja)\b/i.test(language) ? "" : " ");

  // src/i18n/client.ts
  var rules = /* @__PURE__ */ new Map();
  var ruleFor = (locale) => {
    let rule = rules.get(locale);
    if (!rule) rules.set(locale, (rule = new Intl.PluralRules(locale)));
    return rule;
  };
  function fill(message, values = {}) {
    return message.replace(/\{(\w+)\}/g, (hole, name) =>
      name in values ? String(values[name]) : hole,
    );
  }
  function plural(
    message,
    count,
    values = {},
    locale = document.documentElement.lang,
  ) {
    const category = ruleFor(locale).select(count);
    const text =
      message[category] ??
      message.other ??
      Object.values(message).find((form) => typeof form === "string") ??
      "";
    return fill(text, { n: count, ...values });
  }
  function sentences(parts) {
    return parts
      .filter(Boolean)
      .join(sentenceGap(document.documentElement.lang));
  }
  function readText(root) {
    return JSON.parse(root.getAttribute("data-ui") ?? "{}");
  }

  // src/lib/download.ts
  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  var blobOf = (bytes, type) => new Blob([bytes], { type });
  var stamp = () =>
    /* @__PURE__ */ new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1048576).toFixed(1)} MB`;
  }

  // src/lib/dom.ts
  function scoped(selector) {
    const root = document.querySelector(selector);
    if (!root) return void 0;
    return {
      root,
      el: (inner) => {
        const node = root.querySelector(inner);
        if (!node) throw new Error(`Missing ${inner} inside ${selector}`);
        return node;
      },
    };
  }

  // src/lib/file.ts
  function watchDrop(zone, input, onFiles) {
    input.addEventListener("change", () => {
      if (input.files?.length) onFiles(Array.from(input.files));
      input.value = "";
    });
    zone.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      input.click();
    });
    for (const type of ["dragenter", "dragover"]) {
      zone.addEventListener(type, (event) => {
        event.preventDefault();
        zone.dataset.over = "";
      });
    }
    for (const type of ["dragleave", "drop"]) {
      zone.addEventListener(type, (event) => {
        event.preventDefault();
        delete zone.dataset.over;
      });
    }
    zone.addEventListener("drop", (event) => {
      const files = Array.from(event.dataTransfer?.files ?? []);
      if (files.length) onFiles(files);
    });
  }
  async function decodeImage(file) {
    if ("createImageBitmap" in window) {
      try {
        return await createImageBitmap(file, {
          imageOrientation: "from-image",
        });
      } catch {}
    }
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const image = new Image();
      image.onload = () => {
        URL.revokeObjectURL(url);
        resolve(image);
      };
      image.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("The image could not be opened."));
      };
      image.src = url;
    });
  }
  var canvasBlob = (canvas, type, quality) =>
    new Promise((resolve) => canvas.toBlob(resolve, type, quality));

  // src/components/compress-image.ts
  var JPEG = "image/jpeg";
  var PNG = "image/png";
  var WEBP = "image/webp";
  var UNREADABLE = "The image could not be opened.";
  var canShow = (file) =>
    /^image\/(jpeg|jpg|png|webp|gif|avif|bmp|svg\+xml)$/.test(file.type) ||
    /\.(jpe?g|png|webp|gif|avif|bmp|svg)$/i.test(file.name);
  var close = (picture) => {
    if ("close" in picture) picture.close();
  };
  var clamp = (value, low, high) => Math.min(high, Math.max(low, value));
  var pixels = (value, ratio) => Math.max(1, Math.round(value * ratio));
  var extension = (type) =>
    type === PNG ? "png" : type === WEBP ? "webp" : "jpg";
  var scope = scoped("[data-convert]");
  if (scope) {
    const text = readText(scope.root);
    const { el } = scope;
    const root = scope.root;
    const targets = JSON.parse(root.dataset.targets);
    const hasResize = root.dataset.withResize === "true";
    const triesHeic = root.dataset.withHeic === "true";
    const drop = el("[data-drop]");
    const input = el("[data-file]");
    const controls = el("[data-controls]");
    const format = root.querySelector("[data-format]");
    const quality = root.querySelector("[data-quality]");
    const qualityLabel = root.querySelector("[data-quality-label]");
    const side = root.querySelector("[data-side]");
    const sideLabel = root.querySelector("[data-side-label]");
    const hint = el("[data-hint]");
    const list = el("[data-list]");
    const actions = el("[data-actions]");
    const download = el("[data-download]");
    const clear = el("[data-clear]");
    const status = el("[data-status]");
    const intro = status.textContent ?? "";
    const figure = root.querySelector("[data-compare]");
    const limitOptions = root.querySelector("[data-size-options]");
    const limitField = root.querySelector("[data-limit-field]");
    const limitInput = root.querySelector("[data-limit-kb]");
    const kbFormat = new Intl.NumberFormat(
      root.closest("[lang]")?.getAttribute("lang") ?? "en",
      { maximumFractionDigits: 3 },
    );
    let items = [];
    let run = 0;
    let selected;
    const say = (message, tone) => {
      status.textContent = message;
      if (tone) status.dataset.tone = tone;
      else delete status.dataset.tone;
    };
    const probe = document.createElement("canvas");
    const webpWorks = probe.toDataURL(WEBP).startsWith("data:image/webp");
    const load = (file) => decodeImage(file);
    const canDisplay = (file) =>
      new Promise((resolve) => {
        if (canShow(file)) return resolve(true);
        const url = URL.createObjectURL(file);
        const image = new Image();
        image.onload = () => {
          URL.revokeObjectURL(url);
          resolve(image.naturalWidth > 0);
        };
        image.onerror = () => {
          URL.revokeObjectURL(url);
          resolve(false);
        };
        image.src = url;
      });
    const hasSeeThrough = (picture) => {
      const canvas = document.createElement("canvas");
      const ratio = 64 / Math.max(picture.width, picture.height);
      canvas.width = pixels(picture.width, ratio);
      canvas.height = pixels(picture.height, ratio);
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) return false;
      context.drawImage(picture, 0, 0, canvas.width, canvas.height);
      const data = context.getImageData(0, 0, canvas.width, canvas.height).data;
      for (let index = 3; index < data.length; index += 4) {
        if (data[index] < 250) return true;
      }
      return false;
    };
    const pickType = (item, picture, format2) => {
      const chosen =
        targets.find((target) => target.value === format2) ?? targets[0];
      if (chosen.value !== "auto") {
        if (chosen.value === WEBP && !webpWorks)
          return { type: PNG, note: text.cannotSaveWebp };
        return { type: chosen.value };
      }
      const same = item.file.type === "image/jpg" ? JPEG : item.file.type;
      const kept = targets.find((target) => target.value === same);
      if (kept && (same !== WEBP || webpWorks)) return { type: same };
      if (item.file.type === "image/gif") {
        return { type: JPEG, note: text.gifFirstFrame };
      }
      return hasSeeThrough(picture)
        ? { type: PNG, note: text.savedAsPng }
        : { type: JPEG, note: text.becameJpeg };
    };
    const paint = (
      picture,
      type,
      width,
      height,
      canvas = document.createElement("canvas"),
    ) => {
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d", { alpha: type !== JPEG });
      if (!context) throw new Error(text.cannotDraw);
      if (type === JPEG) {
        context.fillStyle = "#fff";
        context.fillRect(0, 0, width, height);
      }
      context.drawImage(picture, 0, 0, width, height);
      return canvas;
    };
    const save = async (canvas, type, level) => {
      const blob = await canvasBlob(canvas, type, level);
      if (!blob) throw new Error(text.cannotSave);
      return { blob, type: blob.type };
    };
    const draw = (picture, type, width, height, level) =>
      save(paint(picture, type, width, height), type, level);
    const underLimit = async (item, picture, type, limit, isCurrent) => {
      const full = Math.max(...item.size);
      const canvas = document.createElement("canvas");
      let longest = Math.min(full, 4096);
      try {
        while (isCurrent()) {
          item.saved = [
            pixels(item.size[0], longest / full),
            pixels(item.size[1], longest / full),
          ];
          paint(picture, type, ...item.saved, canvas);
          const highQuality = await save(canvas, type, 1);
          if (highQuality.blob.size <= limit) return highQuality;
          const lossy = highQuality.type === JPEG || highQuality.type === WEBP;
          const small = lossy ? await save(canvas, type, 0.35) : highQuality;
          if (small.blob.size <= limit) {
            let best = small;
            let low = 0.35;
            let high = 1;
            for (let i2 = 0; i2 < 6 && isCurrent(); i2 += 1) {
              const level = (low + high) / 2;
              const candidate = await save(canvas, type, level);
              if (candidate.blob.size <= limit) {
                best = candidate;
                low = level;
              } else {
                high = level;
              }
            }
            return best;
          }
          if (longest === 1) break;
          longest = Math.max(
            1,
            Math.floor(
              longest * Math.min(0.85, Math.sqrt(limit / small.blob.size)),
            ),
          );
        }
        throw new Error(text.cannotMeetLimit);
      } finally {
        canvas.width = canvas.height = 0;
      }
    };
    const convert = async (item, onShow, settings, isCurrent) => {
      if (item.broken) throw new Error(item.broken);
      const picture = await load(item.file);
      try {
        item.size = [picture.width, picture.height];
        if (!isCurrent()) return;
        const { type, note } = pickType(item, picture, settings.format);
        const originalType =
          item.file.type === "image/jpg" ? JPEG : item.file.type;
        if (
          settings.limit &&
          type === originalType &&
          item.file.size <= settings.limit
        ) {
          item.saved = item.size;
          item.kept = true;
          item.output = item.file;
          item.name = item.file.name;
          return;
        }
        const attempt = (longest) => {
          const ratio = Math.min(
            1,
            longest / Math.max(item.size[0], item.size[1]),
          );
          item.saved = [
            pixels(item.size[0], ratio),
            pixels(item.size[1], ratio),
          ];
          return draw(
            picture,
            type,
            item.saved[0],
            item.saved[1],
            settings.quality,
          );
        };
        const wanted = settings.longest;
        let saved;
        if (settings.limit) {
          saved = await underLimit(
            item,
            picture,
            type,
            settings.limit,
            isCurrent,
          );
        } else
          try {
            saved = await attempt(wanted);
          } catch (error) {
            if (wanted <= 4096 || Math.max(...item.saved) <= 4096) throw error;
            saved = await attempt(4096);
            item.note = text.sizeCapped;
          }
        item.note ?? (item.note = note);
        if (saved.type !== type) item.note = text.cannotSaveFormat;
        const resized =
          item.saved[0] !== item.size[0] || item.saved[1] !== item.size[1];
        const sameFormat = saved.type === originalType;
        item.kept = sameFormat && !resized && saved.blob.size >= item.file.size;
        item.output = item.kept ? item.file : saved.blob;
        const base = item.file.name.replace(/\.[^.]+$/, "") || "image";
        item.name = item.kept
          ? item.file.name
          : `${base}${resized ? `-${item.saved.join("x")}` : ""}.${extension(saved.type)}`;
        if (onShow && item.preview === void 0 && !canShow(item.file)) {
          item.preview = (await canDisplay(item.file))
            ? null
            : (
                await draw(
                  picture,
                  item.output.type === PNG ? PNG : JPEG,
                  item.size[0],
                  item.size[1],
                  1,
                )
              ).blob;
        }
      } finally {
        close(picture);
      }
    };
    const watchCompare = (host) => {
      const view = host.querySelector("[data-view]");
      const world = host.querySelector("[data-world]");
      const before = host.querySelector("[data-before]");
      const after = host.querySelector("[data-after]");
      const result = host.querySelector("[data-result]");
      const divider = host.querySelector("[data-divider]");
      const caption = host.querySelector("[data-caption]");
      const zooms = Array.from(host.querySelectorAll("[data-zoom]"));
      let split = 0.5;
      let zoom = "fit";
      let pan = { x: 0, y: 0 };
      let drag;
      let width = 0;
      let height = 0;
      let resultUrl;
      let showing = 0;
      const scaleFor = (value) =>
        value === "fit"
          ? Math.min(view.clientWidth / width, view.clientHeight / height)
          : value;
      const place = () => {
        if (!width) return;
        const box = view.clientWidth;
        const deep = view.clientHeight;
        const scale = scaleFor(zoom);
        const wide = width * scale;
        const tall = height * scale;
        pan = {
          x: wide <= box ? (box - wide) / 2 : clamp(pan.x, box - wide, 0),
          y: tall <= deep ? (deep - tall) / 2 : clamp(pan.y, deep - tall, 0),
        };
        world.style.transform = `translate(${pan.x}px, ${pan.y}px) scale(${scale})`;
        const cut = clamp(((split * box - pan.x) / wide) * 100, 0, 100);
        after.style.clipPath = `inset(0 0 0 ${cut}%)`;
        divider.style.left = `${split * 100}%`;
      };
      const setZoom = (value) => {
        if (width) {
          const before2 = scaleFor(zoom);
          const middle = {
            x: (view.clientWidth / 2 - pan.x) / before2,
            y: (view.clientHeight / 2 - pan.y) / before2,
          };
          const after2 = scaleFor(value);
          pan = {
            x: view.clientWidth / 2 - middle.x * after2,
            y: view.clientHeight / 2 - middle.y * after2,
          };
        }
        zoom = value;
        zooms.forEach((button) =>
          button.setAttribute(
            "aria-pressed",
            String(button.dataset.zoom === String(value)),
          ),
        );
        if (typeof zoom === "number" && zoom >= 2) host.dataset.close = "";
        else delete host.dataset.close;
        place();
      };
      const label = (item) => {
        const resized =
          item.saved[0] !== item.size[0] || item.saved[1] !== item.size[1];
        caption.textContent = `${item.file.name} \xB7 ${item.size.join(" \xD7 ")}${resized ? ` \u2192 ${item.saved.join(" \xD7 ")}` : ""}${item.kept ? " \xB7 " + text.keptAsIs : ""}`;
      };
      const copy = async (item) => {
        const picture = await load(item.file);
        try {
          return (
            await draw(
              picture,
              item.output?.type === PNG ? PNG : JPEG,
              item.size[0],
              item.size[1],
              1,
            )
          ).blob;
        } finally {
          close(picture);
        }
      };
      const original = async (item) => {
        if (item.preview === void 0) {
          try {
            item.preview = (await canDisplay(item.file))
              ? null
              : await copy(item);
          } catch {
            item.preview = item.output;
          }
        }
        item.url ?? (item.url = URL.createObjectURL(item.preview ?? item.file));
        return item.url;
      };
      const refresh = (item) => {
        const stale = resultUrl;
        resultUrl = item.output ? URL.createObjectURL(item.output) : void 0;
        result.src = resultUrl ?? "";
        if (stale) window.setTimeout(() => URL.revokeObjectURL(stale), 5e3);
        label(item);
      };
      zooms.forEach((button) => {
        button.disabled = false;
        button.addEventListener("click", () =>
          setZoom(
            button.dataset.zoom === "fit" ? "fit" : Number(button.dataset.zoom),
          ),
        );
      });
      divider.disabled = false;
      view.addEventListener("pointerdown", (event) => {
        if (!width || (event.pointerType === "mouse" && event.button !== 0))
          return;
        const box = view.getBoundingClientRect();
        const onLine =
          Math.abs(event.clientX - box.left - split * box.width) < 20;
        drag = {
          mode: onLine ? "split" : "pan",
          x: event.clientX,
          y: event.clientY,
          split,
          pan,
        };
        try {
          view.setPointerCapture(event.pointerId);
        } catch {}
        view.dataset.drag = drag.mode;
        event.preventDefault();
      });
      view.addEventListener("pointermove", (event) => {
        if (!drag) return;
        if (drag.mode === "split") {
          const box = view.getBoundingClientRect();
          split = clamp((event.clientX - box.left) / box.width, 0, 1);
        } else {
          pan = {
            x: drag.pan.x + event.clientX - drag.x,
            y: drag.pan.y + event.clientY - drag.y,
          };
        }
        place();
      });
      const release = () => {
        drag = void 0;
        delete view.dataset.drag;
      };
      for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
        view.addEventListener(type, release);
      divider.addEventListener("keydown", (event) => {
        if (event.key === "Home") split = 0;
        else if (event.key === "End") split = 1;
        else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          split = clamp(
            split + (event.key === "ArrowLeft" ? -0.03 : 0.03),
            0,
            1,
          );
        } else {
          return;
        }
        event.preventDefault();
        place();
      });
      new ResizeObserver(place).observe(view);
      return {
        async show(item) {
          const ticket = ++showing;
          width = item.size[0];
          height = item.size[1];
          split = 0.5;
          world.style.inlineSize = `${width}px`;
          world.style.blockSize = `${height}px`;
          host.style.setProperty("--ratio", String(width / height));
          host.hidden = false;
          const url = await original(item);
          if (ticket !== showing) return;
          before.src = url;
          refresh(item);
          setZoom("fit");
        },
        refresh,
        reset() {
          showing += 1;
          width = 0;
          host.hidden = true;
          caption.textContent = "";
          before.removeAttribute("src");
          result.removeAttribute("src");
        },
      };
    };
    const compare = figure ? watchCompare(figure) : void 0;
    const select = (item) => {
      selected = item;
      items.forEach((other) =>
        other.node
          .querySelector("[data-pick]")
          ?.setAttribute("aria-pressed", String(other === item)),
      );
      if (item) void compare?.show(item);
    };
    const render = (item, limit = 0) => {
      const summary = document.createElement("span");
      summary.className = "ci-text";
      const badge = document.createElement("span");
      badge.className = "badge";
      item.node.className = "ci-row";
      item.node.replaceChildren(summary, badge);
      if (item === selected) item.node.dataset.selected = "";
      else delete item.node.dataset.selected;
      if (!item.output) {
        summary.textContent = `${item.file.name} \xB7 ${formatBytes(item.file.size)}`;
        if (item.error) {
          badge.textContent = item.broken ? text.couldNotBeOpened : item.error;
          badge.dataset.tone = "error";
        } else {
          badge.textContent = text.working;
        }
        return;
      }
      const before = item.file.size;
      const after = item.output.size;
      const share = before ? Math.round((after / before) * 100) : 100;
      const resized =
        item.saved[0] !== item.size[0] || item.saved[1] !== item.size[1];
      const detail = document.createElement("small");
      detail.textContent = [
        `${item.size.join(" \xD7 ")}${resized ? ` \u2192 ${item.saved.join(" \xD7 ")}` : ""}`,
        item.note,
      ]
        .filter(Boolean)
        .join(" \xB7 ");
      const change =
        share <= 100
          ? fill(text.smaller, { percent: 100 - share })
          : fill(text.larger, { percent: share - 100 });
      const showSize = (bytes) =>
        limit ? `${kbFormat.format(bytes / 1e3)} KB` : formatBytes(bytes);
      summary.textContent = item.kept
        ? `${item.file.name} \xB7 ${showSize(before)} \xB7 ${limit ? text.unchanged : text.alreadySmallest}`
        : `${item.name} \xB7 ${showSize(before)} \u2192 ${showSize(after)} (${change})`;
      summary.append(detail);
      badge.textContent = limit
        ? text.fitsLimit
        : item.kept
          ? text.unchanged
          : text.ready;
      badge.dataset.tone = "ok";
      if (compare) {
        const pick = document.createElement("button");
        pick.type = "button";
        pick.className = "button secondary ci-pick";
        pick.textContent = text.compare;
        pick.setAttribute("aria-pressed", String(item === selected));
        pick.dataset.pick = "";
        pick.addEventListener("click", () => select(item));
        item.node.append(pick);
      }
    };
    const refreshControls = () => {
      const picked =
        limitOptions?.querySelector("[data-limit]:checked")?.value ?? "manual";
      if (limitField) limitField.hidden = picked !== "custom";
      root.querySelectorAll("[data-manual]").forEach((field) => {
        field.hidden = picked !== "manual";
      });
      return picked;
    };
    const process = async (ticket) => {
      const picked = refreshControls();
      if (!items.length) return;
      download.disabled = true;
      const kb =
        picked === "manual"
          ? 0
          : picked === "custom"
            ? limitInput.valueAsNumber
            : Number(picked);
      if (
        picked !== "manual" &&
        (!Number.isSafeInteger(kb * 1e3) || !Number.isInteger(kb) || kb < 1)
      ) {
        say(text.invalidLimit, "error");
        return;
      }
      const settings = {
        format: format?.value,
        quality: Number(quality?.value ?? 90) / 100,
        // The end of the size slider means "leave the size alone".
        longest:
          side && Number(side.value) < Number(side.max)
            ? Number(side.value)
            : Infinity,
        limit: kb * 1e3,
      };
      const isCurrent = () => ticket === run;
      const shown = selected && items.includes(selected) ? selected : items[0];
      const queue =
        selected && items.includes(selected)
          ? [selected, ...items.filter((item) => item !== selected)]
          : items;
      let next = 0;
      let done = 0;
      await Promise.all(
        Array.from({ length: Math.min(2, queue.length) }, async () => {
          while (next < queue.length) {
            const item = queue[next++];
            if (!isCurrent()) return;
            const result = {
              ...item,
              output: void 0,
              kept: void 0,
              note: void 0,
              error: void 0,
            };
            try {
              await convert(result, item === shown, settings, isCurrent);
            } catch (error) {
              const message = error instanceof Error ? error.message : "";
              if (message === UNREADABLE) result.broken = text.cannotOpen;
              result.error = result.broken ?? (message || text.cannotSave);
            }
            if (!isCurrent()) return;
            Object.assign(item, result);
            done += 1;
            render(item, settings.limit);
            if (item === selected) compare?.refresh(item);
            say(fill(text.converting, { done, total: items.length }));
          }
        }),
      );
      if (ticket !== run) return;
      const ready = items.filter((item) => item.output);
      if (!selected?.output) select(ready[0]);
      download.disabled = ready.length === 0;
      download.textContent = plural(text.downloadImages, ready.length);
      actions.hidden = ready.length === 0;
      const lossless =
        !settings.limit &&
        !!quality &&
        ready.some((item) => item.output.type === PNG);
      hint.textContent = lossless
        ? hasResize
          ? text.pngHintResize
          : text.pngHint
        : "";
      hint.hidden = !lossless;
      const broken = items.length - ready.length;
      if (settings.limit && broken)
        say(
          ready.length ? text.someFailedTarget : text.noneReadyTarget,
          "error",
        );
      else if (!ready.length)
        say(plural(text.noneOpened, items.length), "error");
      else if (broken)
        say(
          sentences([
            plural(text.someReady, items.length, { ready: ready.length }),
            plural(text.couldNotOpenCount, broken),
          ]),
        );
      else
        say(
          plural(compare ? text.allReadyCompare : text.allReady, ready.length),
          "ok",
        );
    };
    let timer;
    let work = Promise.resolve();
    const queueWork = (delay = 0) => {
      window.clearTimeout(timer);
      const ticket = ++run;
      download.disabled = true;
      const enqueue = () => {
        work = work
          .then(() => (ticket === run ? process(ticket) : void 0))
          .catch(() => {
            if (ticket === run) say(text.cannotSave, "error");
          });
      };
      if (delay) timer = window.setTimeout(enqueue, delay);
      else enqueue();
    };
    const schedule = () => {
      if (qualityLabel && quality) qualityLabel.textContent = quality.value;
      if (sideLabel && side) {
        const value = Number(side.value);
        sideLabel.textContent =
          value >= Number(side.max) ? text.sizeUnchanged : `${value} px`;
      }
      queueWork(250);
    };
    quality?.addEventListener("input", schedule);
    side?.addEventListener("input", schedule);
    format?.addEventListener("change", () => queueWork());
    limitOptions?.addEventListener("change", (event) => {
      if (event.target === limitInput) return;
      refreshControls();
      queueWork();
    });
    limitInput?.addEventListener("input", () => queueWork(250));
    const take = async (files) => {
      run += 1;
      select(void 0);
      compare?.reset();
      actions.hidden = true;
      hint.hidden = true;
      controls.hidden = false;
      items = files.map((file) => ({
        file,
        node: document.createElement("li"),
        size: [0, 0],
        saved: [0, 0],
      }));
      items.forEach((item) => render(item));
      list.replaceChildren(...items.map((item) => item.node));
      say(plural(text.opening, items.length));
      queueWork();
    };
    download.addEventListener("click", async () => {
      if (download.disabled) return;
      const ready = items.filter((item) => item.output && item.name);
      if (!ready.length) return;
      if (ready.length === 1) {
        downloadBlob(ready[0].output, ready[0].name);
        return;
      }
      const { zipSync: zipSync2 } = await Promise.resolve().then(
        () => (init_browser(), browser_exports),
      );
      const entries = {};
      for (const item of ready) {
        let name = item.name;
        for (let count = 2; name in entries; count += 1)
          name = item.name.replace(/(\.[^.]+)$/, ` (${count})$1`);
        entries[name] = new Uint8Array(await item.output.arrayBuffer());
      }
      downloadBlob(
        blobOf(zipSync2(entries, { level: 0 }), "application/zip"),
        `converted-images-${stamp()}.zip`,
      );
      say(plural(text.downloaded, ready.length), "ok");
    });
    clear.addEventListener("click", () => {
      run += 1;
      select(void 0);
      compare?.reset();
      items = [];
      list.replaceChildren();
      actions.hidden = true;
      controls.hidden = true;
      hint.hidden = true;
      download.disabled = true;
      download.textContent = text.download;
      say(intro);
    });
    download.disabled = false;
    clear.disabled = false;
    watchDrop(drop, input, (files) => void take(files));
    window.addEventListener("pagehide", () => {
      items.forEach((item) => {
        if (item.url) URL.revokeObjectURL(item.url);
      });
    });
  }
})();
