import { t as __commonJSMin } from "../_runtime.mjs";
import { f as globalthis_default, p as init_globalthis } from "./@tanstack/router-core+[...].mjs";
//#region node_modules/protobufjs/src/util/aspromise.js
var require_aspromise = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = asPromise;
	/**
	* Callback as used by {@link util.asPromise}.
	* @typedef asPromiseCallback
	* @type {function}
	* @param {Error|null} error Error, if any
	* @param {...*} params Additional arguments
	* @returns {undefined}
	*/
	/**
	* Returns a promise from a node-style callback function.
	* @memberof util
	* @param {asPromiseCallback} fn Function to call
	* @param {*} ctx Function context
	* @param {...*} params Function arguments
	* @returns {Promise<*>} Promisified function
	*/
	function asPromise(fn, ctx) {
		var params = new Array(arguments.length - 1), offset = 0, index = 2, pending = true;
		while (index < arguments.length) params[offset++] = arguments[index++];
		return new Promise(function executor(resolve, reject) {
			params[offset] = function callback(err) {
				if (pending) {
					pending = false;
					if (err) reject(err);
					else {
						var params = new Array(arguments.length - 1), offset = 0;
						while (offset < params.length) params[offset++] = arguments[offset];
						resolve.apply(null, params);
					}
				}
			};
			try {
				fn.apply(ctx || null, params);
			} catch (err) {
				if (pending) {
					pending = false;
					reject(err);
				}
			}
		});
	}
}));
//#endregion
//#region node_modules/protobufjs/src/util/base64.js
var require_base64 = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* A minimal base64 implementation for number arrays.
	* @memberof util
	* @namespace
	*/
	var base64 = exports;
	/**
	* Calculates the byte length of a base64 encoded string.
	* @param {string} string Base64 encoded string
	* @returns {number} Byte length
	*/
	base64.length = function length(string) {
		var p = string.length;
		if (!p) return 0;
		while (p > 0 && string.charAt(p - 1) === "=") --p;
		return Math.floor(p * 3 / 4);
	};
	var b64 = new Array(64);
	var s64 = new Array(123);
	for (var i = 0; i < 64;) s64[b64[i] = i < 26 ? i + 65 : i < 52 ? i + 71 : i < 62 ? i - 4 : i - 59 | 43] = i++;
	s64[45] = 62;
	s64[95] = 63;
	/**
	* Encodes a buffer to a base64 encoded string.
	* @param {Uint8Array} buffer Source buffer
	* @param {number} start Source start
	* @param {number} end Source end
	* @returns {string} Base64 encoded string
	*/
	base64.encode = function encode(buffer, start, end) {
		var parts = null, chunk = [];
		var i = 0, j = 0, t;
		while (start < end) {
			var b = buffer[start++];
			switch (j) {
				case 0:
					chunk[i++] = b64[b >> 2];
					t = (b & 3) << 4;
					j = 1;
					break;
				case 1:
					chunk[i++] = b64[t | b >> 4];
					t = (b & 15) << 2;
					j = 2;
					break;
				case 2:
					chunk[i++] = b64[t | b >> 6];
					chunk[i++] = b64[b & 63];
					j = 0;
			}
			if (i > 8191) {
				(parts || (parts = [])).push(String.fromCharCode.apply(String, chunk));
				i = 0;
			}
		}
		if (j) {
			chunk[i++] = b64[t];
			chunk[i++] = 61;
			if (j === 1) chunk[i++] = 61;
		}
		if (parts) {
			if (i) parts.push(String.fromCharCode.apply(String, chunk.slice(0, i)));
			return parts.join("");
		}
		return String.fromCharCode.apply(String, chunk.slice(0, i));
	};
	var invalidEncoding = "invalid encoding";
	/**
	* Decodes a base64 encoded string to a buffer.
	* @param {string} string Source string
	* @param {Uint8Array} buffer Destination buffer
	* @param {number} offset Destination offset
	* @returns {number} Number of bytes written
	* @throws {Error} If encoding is invalid
	*/
	base64.decode = function decode(string, buffer, offset) {
		var start = offset;
		var j = 0, t;
		for (var i = 0; i < string.length;) {
			var c = string.charCodeAt(i++);
			if (c === 61 && j > 1) break;
			if ((c = s64[c]) === void 0) throw Error(invalidEncoding);
			switch (j) {
				case 0:
					t = c;
					j = 1;
					break;
				case 1:
					buffer[offset++] = t << 2 | (c & 48) >> 4;
					t = c;
					j = 2;
					break;
				case 2:
					buffer[offset++] = (t & 15) << 4 | (c & 60) >> 2;
					t = c;
					j = 3;
					break;
				case 3:
					buffer[offset++] = (t & 3) << 6 | c;
					j = 0;
			}
		}
		if (j === 1) throw Error(invalidEncoding);
		return offset - start;
	};
	var base64Re = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
	var base64UrlRe = /[-_]/;
	var base64UrlNoPaddingRe = /^(?:[A-Za-z0-9_-]{4})*(?:[A-Za-z0-9_-]{2}(?:==)?|[A-Za-z0-9_-]{3}=?)?$/;
	/**
	* Tests if the specified string appears to be base64 encoded.
	* @param {string} string String to test
	* @returns {boolean} `true` if probably base64 encoded, otherwise false
	*/
	base64.test = function test(string) {
		return base64Re.test(string) || base64UrlRe.test(string) && base64UrlNoPaddingRe.test(string);
	};
}));
//#endregion
//#region node_modules/protobufjs/src/util/eventemitter.js
var require_eventemitter = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = EventEmitter;
	/**
	* Constructs a new event emitter instance.
	* @classdesc A minimal event emitter.
	* @memberof util
	* @constructor
	*/
	function EventEmitter() {
		/**
		* Registered listeners.
		* @type {Object.<string,*>}
		* @private
		*/
		this._listeners = Object.create(null);
	}
	/**
	* Event listener as used by {@link util.EventEmitter}.
	* @typedef EventEmitterListener
	* @type {function}
	* @param {...*} args Arguments
	* @returns {undefined}
	*/
	/**
	* Registers an event listener.
	* @param {string} evt Event name
	* @param {EventEmitterListener} fn Listener
	* @param {*} [ctx] Listener context
	* @returns {this} `this`
	*/
	EventEmitter.prototype.on = function on(evt, fn, ctx) {
		(this._listeners[evt] || (this._listeners[evt] = [])).push({
			fn,
			ctx: ctx || this
		});
		return this;
	};
	/**
	* Removes an event listener or any matching listeners if arguments are omitted.
	* @param {string} [evt] Event name. Removes all listeners if omitted.
	* @param {EventEmitterListener} [fn] Listener to remove. Removes all listeners of `evt` if omitted.
	* @returns {this} `this`
	*/
	EventEmitter.prototype.off = function off(evt, fn) {
		if (evt === void 0) this._listeners = Object.create(null);
		else if (fn === void 0) this._listeners[evt] = [];
		else {
			var listeners = this._listeners[evt];
			if (!listeners) return this;
			for (var i = 0; i < listeners.length;) if (listeners[i].fn === fn) listeners.splice(i, 1);
			else ++i;
		}
		return this;
	};
	/**
	* Emits an event by calling its listeners with the specified arguments.
	* @param {string} evt Event name
	* @param {...*} args Arguments
	* @returns {this} `this`
	*/
	EventEmitter.prototype.emit = function emit(evt) {
		var listeners = this._listeners[evt];
		if (listeners) {
			var args = [], i = 1;
			for (; i < arguments.length;) args.push(arguments[i++]);
			for (i = 0; i < listeners.length;) listeners[i].fn.apply(listeners[i++].ctx, args);
		}
		return this;
	};
}));
//#endregion
//#region node_modules/protobufjs/src/util/float.js
var require_float = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = factory(factory);
	/**
	* Reads / writes floats / doubles from / to buffers.
	* @name util.float
	* @namespace
	*/
	/**
	* Writes a 32 bit float to a buffer using little endian byte order.
	* @name util.float.writeFloatLE
	* @function
	* @param {number} val Value to write
	* @param {Uint8Array} buf Target buffer
	* @param {number} pos Target buffer offset
	* @returns {undefined}
	*/
	/**
	* Writes a 32 bit float to a buffer using big endian byte order.
	* @name util.float.writeFloatBE
	* @function
	* @param {number} val Value to write
	* @param {Uint8Array} buf Target buffer
	* @param {number} pos Target buffer offset
	* @returns {undefined}
	*/
	/**
	* Reads a 32 bit float from a buffer using little endian byte order.
	* @name util.float.readFloatLE
	* @function
	* @param {Uint8Array} buf Source buffer
	* @param {number} pos Source buffer offset
	* @returns {number} Value read
	*/
	/**
	* Reads a 32 bit float from a buffer using big endian byte order.
	* @name util.float.readFloatBE
	* @function
	* @param {Uint8Array} buf Source buffer
	* @param {number} pos Source buffer offset
	* @returns {number} Value read
	*/
	/**
	* Writes a 64 bit double to a buffer using little endian byte order.
	* @name util.float.writeDoubleLE
	* @function
	* @param {number} val Value to write
	* @param {Uint8Array} buf Target buffer
	* @param {number} pos Target buffer offset
	* @returns {undefined}
	*/
	/**
	* Writes a 64 bit double to a buffer using big endian byte order.
	* @name util.float.writeDoubleBE
	* @function
	* @param {number} val Value to write
	* @param {Uint8Array} buf Target buffer
	* @param {number} pos Target buffer offset
	* @returns {undefined}
	*/
	/**
	* Reads a 64 bit double from a buffer using little endian byte order.
	* @name util.float.readDoubleLE
	* @function
	* @param {Uint8Array} buf Source buffer
	* @param {number} pos Source buffer offset
	* @returns {number} Value read
	*/
	/**
	* Reads a 64 bit double from a buffer using big endian byte order.
	* @name util.float.readDoubleBE
	* @function
	* @param {Uint8Array} buf Source buffer
	* @param {number} pos Source buffer offset
	* @returns {number} Value read
	*/
	function factory(exports$4) {
		if (typeof Float32Array !== "undefined") (function() {
			var f32 = new Float32Array([-0]), f8b = new Uint8Array(f32.buffer), le = f8b[3] === 128;
			function writeFloat_f32_cpy(val, buf, pos) {
				f32[0] = val;
				buf[pos] = f8b[0];
				buf[pos + 1] = f8b[1];
				buf[pos + 2] = f8b[2];
				buf[pos + 3] = f8b[3];
			}
			function writeFloat_f32_rev(val, buf, pos) {
				f32[0] = val;
				buf[pos] = f8b[3];
				buf[pos + 1] = f8b[2];
				buf[pos + 2] = f8b[1];
				buf[pos + 3] = f8b[0];
			}
			/* istanbul ignore next */
			exports$4.writeFloatLE = le ? writeFloat_f32_cpy : writeFloat_f32_rev;
			/* istanbul ignore next */
			exports$4.writeFloatBE = le ? writeFloat_f32_rev : writeFloat_f32_cpy;
			function readFloat_f32_cpy(buf, pos) {
				f8b[0] = buf[pos];
				f8b[1] = buf[pos + 1];
				f8b[2] = buf[pos + 2];
				f8b[3] = buf[pos + 3];
				return f32[0];
			}
			function readFloat_f32_rev(buf, pos) {
				f8b[3] = buf[pos];
				f8b[2] = buf[pos + 1];
				f8b[1] = buf[pos + 2];
				f8b[0] = buf[pos + 3];
				return f32[0];
			}
			/* istanbul ignore next */
			exports$4.readFloatLE = le ? readFloat_f32_cpy : readFloat_f32_rev;
			/* istanbul ignore next */
			exports$4.readFloatBE = le ? readFloat_f32_rev : readFloat_f32_cpy;
		})();
		else (function() {
			function writeFloat_ieee754(writeUint, val, buf, pos) {
				var sign = val < 0 ? 1 : 0;
				if (sign) val = -val;
				if (val === 0) writeUint(1 / val > 0 ? 0 : 2147483648, buf, pos);
				else if (isNaN(val)) writeUint(2143289344, buf, pos);
				else if (val > 34028234663852886e22) writeUint((sign << 31 | 2139095040) >>> 0, buf, pos);
				else if (val < 11754943508222875e-54) writeUint((sign << 31 | Math.round(val / 1401298464324817e-60)) >>> 0, buf, pos);
				else {
					var exponent = Math.floor(Math.log(val) / Math.LN2), mantissa = Math.round(val * Math.pow(2, -exponent) * 8388608) & 8388607;
					writeUint((sign << 31 | exponent + 127 << 23 | mantissa) >>> 0, buf, pos);
				}
			}
			exports$4.writeFloatLE = writeFloat_ieee754.bind(null, writeUintLE);
			exports$4.writeFloatBE = writeFloat_ieee754.bind(null, writeUintBE);
			function readFloat_ieee754(readUint, buf, pos) {
				var uint = readUint(buf, pos), sign = (uint >> 31) * 2 + 1, exponent = uint >>> 23 & 255, mantissa = uint & 8388607;
				return exponent === 255 ? mantissa ? NaN : sign * Infinity : exponent === 0 ? sign * 1401298464324817e-60 * mantissa : sign * Math.pow(2, exponent - 150) * (mantissa + 8388608);
			}
			exports$4.readFloatLE = readFloat_ieee754.bind(null, readUintLE);
			exports$4.readFloatBE = readFloat_ieee754.bind(null, readUintBE);
		})();
		if (typeof Float64Array !== "undefined") (function() {
			var f64 = new Float64Array([-0]), f8b = new Uint8Array(f64.buffer), le = f8b[7] === 128;
			function writeDouble_f64_cpy(val, buf, pos) {
				f64[0] = val;
				buf[pos] = f8b[0];
				buf[pos + 1] = f8b[1];
				buf[pos + 2] = f8b[2];
				buf[pos + 3] = f8b[3];
				buf[pos + 4] = f8b[4];
				buf[pos + 5] = f8b[5];
				buf[pos + 6] = f8b[6];
				buf[pos + 7] = f8b[7];
			}
			function writeDouble_f64_rev(val, buf, pos) {
				f64[0] = val;
				buf[pos] = f8b[7];
				buf[pos + 1] = f8b[6];
				buf[pos + 2] = f8b[5];
				buf[pos + 3] = f8b[4];
				buf[pos + 4] = f8b[3];
				buf[pos + 5] = f8b[2];
				buf[pos + 6] = f8b[1];
				buf[pos + 7] = f8b[0];
			}
			/* istanbul ignore next */
			exports$4.writeDoubleLE = le ? writeDouble_f64_cpy : writeDouble_f64_rev;
			/* istanbul ignore next */
			exports$4.writeDoubleBE = le ? writeDouble_f64_rev : writeDouble_f64_cpy;
			function readDouble_f64_cpy(buf, pos) {
				f8b[0] = buf[pos];
				f8b[1] = buf[pos + 1];
				f8b[2] = buf[pos + 2];
				f8b[3] = buf[pos + 3];
				f8b[4] = buf[pos + 4];
				f8b[5] = buf[pos + 5];
				f8b[6] = buf[pos + 6];
				f8b[7] = buf[pos + 7];
				return f64[0];
			}
			function readDouble_f64_rev(buf, pos) {
				f8b[7] = buf[pos];
				f8b[6] = buf[pos + 1];
				f8b[5] = buf[pos + 2];
				f8b[4] = buf[pos + 3];
				f8b[3] = buf[pos + 4];
				f8b[2] = buf[pos + 5];
				f8b[1] = buf[pos + 6];
				f8b[0] = buf[pos + 7];
				return f64[0];
			}
			/* istanbul ignore next */
			exports$4.readDoubleLE = le ? readDouble_f64_cpy : readDouble_f64_rev;
			/* istanbul ignore next */
			exports$4.readDoubleBE = le ? readDouble_f64_rev : readDouble_f64_cpy;
		})();
		else (function() {
			function writeDouble_ieee754(writeUint, off0, off1, val, buf, pos) {
				var sign = val < 0 ? 1 : 0;
				if (sign) val = -val;
				if (val === 0) {
					writeUint(0, buf, pos + off0);
					writeUint(1 / val > 0 ? 0 : 2147483648, buf, pos + off1);
				} else if (isNaN(val)) {
					writeUint(0, buf, pos + off0);
					writeUint(2146959360, buf, pos + off1);
				} else if (val > 17976931348623157e292) {
					writeUint(0, buf, pos + off0);
					writeUint((sign << 31 | 2146435072) >>> 0, buf, pos + off1);
				} else {
					var mantissa;
					if (val < 22250738585072014e-324) {
						mantissa = val / 5e-324;
						writeUint(mantissa >>> 0, buf, pos + off0);
						writeUint((sign << 31 | mantissa / 4294967296) >>> 0, buf, pos + off1);
					} else {
						var exponent = Math.floor(Math.log(val) / Math.LN2);
						if (exponent === 1024) exponent = 1023;
						mantissa = val * Math.pow(2, -exponent);
						writeUint(mantissa * 4503599627370496 >>> 0, buf, pos + off0);
						writeUint((sign << 31 | exponent + 1023 << 20 | mantissa * 1048576 & 1048575) >>> 0, buf, pos + off1);
					}
				}
			}
			exports$4.writeDoubleLE = writeDouble_ieee754.bind(null, writeUintLE, 0, 4);
			exports$4.writeDoubleBE = writeDouble_ieee754.bind(null, writeUintBE, 4, 0);
			function readDouble_ieee754(readUint, off0, off1, buf, pos) {
				var lo = readUint(buf, pos + off0), hi = readUint(buf, pos + off1);
				var sign = (hi >> 31) * 2 + 1, exponent = hi >>> 20 & 2047, mantissa = 4294967296 * (hi & 1048575) + lo;
				return exponent === 2047 ? mantissa ? NaN : sign * Infinity : exponent === 0 ? sign * 5e-324 * mantissa : sign * Math.pow(2, exponent - 1075) * (mantissa + 4503599627370496);
			}
			exports$4.readDoubleLE = readDouble_ieee754.bind(null, readUintLE, 0, 4);
			exports$4.readDoubleBE = readDouble_ieee754.bind(null, readUintBE, 4, 0);
		})();
		return exports$4;
	}
	function writeUintLE(val, buf, pos) {
		buf[pos] = val & 255;
		buf[pos + 1] = val >>> 8 & 255;
		buf[pos + 2] = val >>> 16 & 255;
		buf[pos + 3] = val >>> 24;
	}
	function writeUintBE(val, buf, pos) {
		buf[pos] = val >>> 24;
		buf[pos + 1] = val >>> 16 & 255;
		buf[pos + 2] = val >>> 8 & 255;
		buf[pos + 3] = val & 255;
	}
	function readUintLE(buf, pos) {
		return (buf[pos] | buf[pos + 1] << 8 | buf[pos + 2] << 16 | buf[pos + 3] << 24) >>> 0;
	}
	function readUintBE(buf, pos) {
		return (buf[pos] << 24 | buf[pos + 1] << 16 | buf[pos + 2] << 8 | buf[pos + 3]) >>> 0;
	}
}));
//#endregion
//#region node_modules/protobufjs/src/util/utf8.js
var require_utf8 = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* A minimal UTF8 implementation.
	* @memberof util
	* @namespace
	*/
	var utf8 = exports;
	var looseDecoder = new TextDecoder("utf-8", { ignoreBOM: true });
	var strictDecoder;
	var TEXT_DECODER_MIN_LENGTH = 64;
	try {
		strictDecoder = new TextDecoder("utf-8", {
			fatal: true,
			ignoreBOM: true
		});
	} catch (err) {
		strictDecoder = looseDecoder;
	}
	/**
	* Calculates the UTF8 byte length of a string.
	* @param {string} string String
	* @returns {number} Byte length
	*/
	utf8.length = function utf8_length(string) {
		var len = 0, c = 0;
		for (var i = 0; i < string.length; ++i) {
			c = string.charCodeAt(i);
			if (c < 128) len += 1;
			else if (c < 2048) len += 2;
			else if ((c & 64512) === 55296 && (string.charCodeAt(i + 1) & 64512) === 56320) {
				++i;
				len += 4;
			} else len += 3;
		}
		return len;
	};
	function utf8_read_decoder(decoder, buffer, start, end) {
		var source = start === 0 && end === buffer.length ? buffer : buffer.subarray(start, end);
		return decoder.decode(source);
	}
	/**
	* Reads UTF8 bytes as a string.
	* @param {Uint8Array} buffer Source buffer
	* @param {number} start Source start
	* @param {number} end Source end
	* @returns {string} String read
	*/
	utf8.read = function utf8_read_loose(buffer, start, end) {
		if (end - start < 1) return "";
		if (end - start >= TEXT_DECODER_MIN_LENGTH) return utf8_read_decoder(looseDecoder, buffer, start, end);
		var str = "", i = start, c1, c2, c3, c4, c5, c6, c7, c8;
		for (; i + 7 < end; i += 8) {
			c1 = buffer[i];
			c2 = buffer[i + 1];
			c3 = buffer[i + 2];
			c4 = buffer[i + 3];
			c5 = buffer[i + 4];
			c6 = buffer[i + 5];
			c7 = buffer[i + 6];
			c8 = buffer[i + 7];
			if ((c1 | c2 | c3 | c4 | c5 | c6 | c7 | c8) & 128) return str + utf8_read_decoder(looseDecoder, buffer, i, end);
			str += String.fromCharCode(c1, c2, c3, c4, c5, c6, c7, c8);
		}
		for (; i < end; ++i) {
			c1 = buffer[i];
			if (c1 & 128) return str + utf8_read_decoder(looseDecoder, buffer, i, end);
			str += String.fromCharCode(c1);
		}
		return str;
	};
	/**
	* Reads UTF8 bytes as a string, rejecting invalid UTF8.
	* @param {Uint8Array} buffer Source buffer
	* @param {number} start Source start
	* @param {number} end Source end
	* @returns {string} String read
	*/
	utf8.readStrict = function utf8_read_strict(buffer, start, end) {
		if (end - start < 1) return "";
		if (end - start >= TEXT_DECODER_MIN_LENGTH) return utf8_read_decoder(strictDecoder, buffer, start, end);
		var str = "", i = start, c1, c2, c3, c4, c5, c6, c7, c8;
		for (; i + 7 < end; i += 8) {
			c1 = buffer[i];
			c2 = buffer[i + 1];
			c3 = buffer[i + 2];
			c4 = buffer[i + 3];
			c5 = buffer[i + 4];
			c6 = buffer[i + 5];
			c7 = buffer[i + 6];
			c8 = buffer[i + 7];
			if ((c1 | c2 | c3 | c4 | c5 | c6 | c7 | c8) & 128) return str + utf8_read_decoder(strictDecoder, buffer, i, end);
			str += String.fromCharCode(c1, c2, c3, c4, c5, c6, c7, c8);
		}
		for (; i < end; ++i) {
			c1 = buffer[i];
			if (c1 & 128) return str + utf8_read_decoder(strictDecoder, buffer, i, end);
			str += String.fromCharCode(c1);
		}
		return str;
	};
	/**
	* Writes a string as UTF8 bytes.
	* @param {string} string Source string
	* @param {Uint8Array} buffer Destination buffer
	* @param {number} offset Destination offset
	* @returns {number} Bytes written
	*/
	utf8.write = function utf8_write(string, buffer, offset) {
		var start = offset, c1, c2;
		for (var i = 0; i < string.length; ++i) {
			c1 = string.charCodeAt(i);
			if (c1 < 128) buffer[offset++] = c1;
			else if (c1 < 2048) {
				buffer[offset++] = c1 >> 6 | 192;
				buffer[offset++] = c1 & 63 | 128;
			} else if ((c1 & 64512) === 55296 && ((c2 = string.charCodeAt(i + 1)) & 64512) === 56320) {
				c1 = 65536 + ((c1 & 1023) << 10) + (c2 & 1023);
				++i;
				buffer[offset++] = c1 >> 18 | 240;
				buffer[offset++] = c1 >> 12 & 63 | 128;
				buffer[offset++] = c1 >> 6 & 63 | 128;
				buffer[offset++] = c1 & 63 | 128;
			} else {
				buffer[offset++] = c1 >> 12 | 224;
				buffer[offset++] = c1 >> 6 & 63 | 128;
				buffer[offset++] = c1 & 63 | 128;
			}
		}
		return offset - start;
	};
}));
//#endregion
//#region node_modules/protobufjs/src/util/pool.js
var require_pool = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = pool;
	/**
	* An allocator as used by {@link util.pool}.
	* @typedef PoolAllocator
	* @type {function}
	* @param {number} size Buffer size
	* @returns {Uint8Array} Buffer
	*/
	/**
	* A slicer as used by {@link util.pool}.
	* @typedef PoolSlicer
	* @type {function}
	* @param {number} start Start offset
	* @param {number} end End offset
	* @returns {Uint8Array} Buffer slice
	* @this Uint8Array
	*/
	/**
	* A general purpose buffer pool.
	* @memberof util
	* @function
	* @param {PoolAllocator} alloc Allocator
	* @param {PoolSlicer} slice Slicer
	* @param {number} [size=8192] Slab size
	* @returns {PoolAllocator} Pooled allocator
	*/
	function pool(alloc, slice, size) {
		var SIZE = size || 8192;
		var MAX = SIZE >>> 1;
		var slab = null;
		var offset = SIZE;
		return function pool_alloc(size) {
			if (size < 1 || size > MAX) return alloc(size);
			if (offset + size > SIZE) {
				slab = alloc(SIZE);
				offset = 0;
			}
			var buf = slice.call(slab, offset, offset += size);
			if (offset & 7) offset = (offset | 7) + 1;
			return buf;
		};
	}
}));
//#endregion
//#region node_modules/protobufjs/src/util/longbits.js
var require_longbits = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = LongBits;
	var Long;
	/**
	* Constructs new long bits.
	* @classdesc Helper class for working with the low and high bits of a 64 bit value.
	* @memberof util
	* @constructor
	* @param {number} lo Low 32 bits, unsigned
	* @param {number} hi High 32 bits, unsigned
	*/
	function LongBits(lo, hi) {
		/**
		* Low bits.
		* @type {number}
		*/
		this.lo = lo >>> 0;
		/**
		* High bits.
		* @type {number}
		*/
		this.hi = hi >>> 0;
	}
	/**
	* Zero bits.
	* @memberof util.LongBits
	* @type {util.LongBits}
	*/
	var zero = LongBits.zero = new LongBits(0, 0);
	zero.toNumber = function() {
		return 0;
	};
	zero.zzEncode = zero.zzDecode = function() {
		return this;
	};
	zero.length = function() {
		return 1;
	};
	/**
	* Zero hash.
	* @memberof util.LongBits
	* @type {string}
	*/
	var zeroHash = LongBits.zeroHash = "\0\0\0\0\0\0\0\0";
	/**
	* Constructs new long bits from the specified number.
	* @param {number} value Value
	* @returns {util.LongBits} Instance
	*/
	LongBits.fromNumber = function fromNumber(value) {
		if (value === 0) return zero;
		var sign = value < 0;
		if (sign) value = -value;
		var lo = value >>> 0, hi = (value - lo) / 4294967296 >>> 0;
		if (sign) {
			hi = ~hi >>> 0;
			lo = ~lo >>> 0;
			if (++lo > 4294967295) {
				lo = 0;
				if (++hi > 4294967295) hi = 0;
			}
		}
		return new LongBits(lo, hi);
	};
	/**
	* Constructs new long bits from a number, long or string.
	* @param {Long|number|string} value Value
	* @returns {util.LongBits} Instance
	*/
	LongBits.from = function from(value) {
		if (typeof value === "number") return LongBits.fromNumber(value);
		if (typeof value === "string" || value instanceof String) {
			/* istanbul ignore else */
			if (Long) value = Long.fromString(value);
			else return LongBits.fromNumber(parseInt(value, 10));
		}
		return value.low || value.high ? new LongBits(value.low >>> 0, value.high >>> 0) : zero;
	};
	/**
	* Converts this long bits to a possibly unsafe JavaScript number.
	* @param {boolean} [unsigned=false] Whether unsigned or not
	* @returns {number} Possibly unsafe number
	*/
	LongBits.prototype.toNumber = function toNumber(unsigned) {
		if (!unsigned && this.hi >>> 31) {
			var lo = ~this.lo + 1 >>> 0, hi = ~this.hi >>> 0;
			if (!lo) hi = hi + 1 >>> 0;
			return -(lo + hi * 4294967296);
		}
		return this.lo + this.hi * 4294967296;
	};
	/**
	* Converts this long bits to a long.
	* @param {boolean} [unsigned=false] Whether unsigned or not
	* @returns {Long} Long
	*/
	LongBits.prototype.toLong = function toLong(unsigned) {
		return Long ? new Long(this.lo | 0, this.hi | 0, Boolean(unsigned)) : {
			low: this.lo | 0,
			high: this.hi | 0,
			unsigned: Boolean(unsigned)
		};
	};
	var charCodeAt = String.prototype.charCodeAt;
	/**
	* Constructs new long bits from the specified 8 characters long hash.
	* @param {string} hash Hash
	* @returns {util.LongBits} Bits
	*/
	LongBits.fromHash = function fromHash(hash) {
		if (hash === zeroHash) return zero;
		return new LongBits((charCodeAt.call(hash, 0) | charCodeAt.call(hash, 1) << 8 | charCodeAt.call(hash, 2) << 16 | charCodeAt.call(hash, 3) << 24) >>> 0, (charCodeAt.call(hash, 4) | charCodeAt.call(hash, 5) << 8 | charCodeAt.call(hash, 6) << 16 | charCodeAt.call(hash, 7) << 24) >>> 0);
	};
	/**
	* Converts this long bits to a 8 characters long hash.
	* @returns {string} Hash
	*/
	LongBits.prototype.toHash = function toHash() {
		return String.fromCharCode(this.lo & 255, this.lo >>> 8 & 255, this.lo >>> 16 & 255, this.lo >>> 24, this.hi & 255, this.hi >>> 8 & 255, this.hi >>> 16 & 255, this.hi >>> 24);
	};
	/**
	* Zig-zag encodes this long bits.
	* @returns {util.LongBits} `this`
	*/
	LongBits.prototype.zzEncode = function zzEncode() {
		var mask = this.hi >> 31;
		this.hi = ((this.hi << 1 | this.lo >>> 31) ^ mask) >>> 0;
		this.lo = (this.lo << 1 ^ mask) >>> 0;
		return this;
	};
	/**
	* Zig-zag decodes this long bits.
	* @returns {util.LongBits} `this`
	*/
	LongBits.prototype.zzDecode = function zzDecode() {
		var mask = -(this.lo & 1);
		this.lo = ((this.lo >>> 1 | this.hi << 31) ^ mask) >>> 0;
		this.hi = (this.hi >>> 1 ^ mask) >>> 0;
		return this;
	};
	/**
	* Calculates the length of this longbits when encoded as a varint.
	* @returns {number} Length
	*/
	LongBits.prototype.length = function length() {
		var part0 = this.lo, part1 = (this.lo >>> 28 | this.hi << 4) >>> 0, part2 = this.hi >>> 24;
		return part2 === 0 ? part1 === 0 ? part0 < 16384 ? part0 < 128 ? 1 : 2 : part0 < 2097152 ? 3 : 4 : part1 < 16384 ? part1 < 128 ? 5 : 6 : part1 < 2097152 ? 7 : 8 : part2 < 128 ? 9 : 10;
	};
	LongBits._configure = function(Long_) {
		Long = Long_;
	};
}));
//#endregion
//#region node_modules/long/umd/index.js
var require_umd = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	(function(global, factory) {
		function preferDefault(exports$1) {
			return exports$1.default || exports$1;
		}
		if (typeof define === "function" && define.amd) define([], function() {
			var exports$2 = {};
			factory(exports$2);
			return preferDefault(exports$2);
		});
		else if (typeof exports === "object") {
			factory(exports);
			if (typeof module === "object") module.exports = preferDefault(exports);
		} else (function() {
			var exports$3 = {};
			factory(exports$3);
			global.Long = preferDefault(exports$3);
		})();
	})(typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : exports, function(_exports) {
		"use strict";
		Object.defineProperty(_exports, "__esModule", { value: true });
		_exports.default = void 0;
		/**
		* @license
		* Copyright 2009 The Closure Library Authors
		* Copyright 2020 Daniel Wirtz / The long.js Authors.
		*
		* Licensed under the Apache License, Version 2.0 (the "License");
		* you may not use this file except in compliance with the License.
		* You may obtain a copy of the License at
		*
		*     http://www.apache.org/licenses/LICENSE-2.0
		*
		* Unless required by applicable law or agreed to in writing, software
		* distributed under the License is distributed on an "AS IS" BASIS,
		* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
		* See the License for the specific language governing permissions and
		* limitations under the License.
		*
		* SPDX-License-Identifier: Apache-2.0
		*/
		var wasm = null;
		try {
			wasm = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([
				0,
				97,
				115,
				109,
				1,
				0,
				0,
				0,
				1,
				13,
				2,
				96,
				0,
				1,
				127,
				96,
				4,
				127,
				127,
				127,
				127,
				1,
				127,
				3,
				7,
				6,
				0,
				1,
				1,
				1,
				1,
				1,
				6,
				6,
				1,
				127,
				1,
				65,
				0,
				11,
				7,
				50,
				6,
				3,
				109,
				117,
				108,
				0,
				1,
				5,
				100,
				105,
				118,
				95,
				115,
				0,
				2,
				5,
				100,
				105,
				118,
				95,
				117,
				0,
				3,
				5,
				114,
				101,
				109,
				95,
				115,
				0,
				4,
				5,
				114,
				101,
				109,
				95,
				117,
				0,
				5,
				8,
				103,
				101,
				116,
				95,
				104,
				105,
				103,
				104,
				0,
				0,
				10,
				191,
				1,
				6,
				4,
				0,
				35,
				0,
				11,
				36,
				1,
				1,
				126,
				32,
				0,
				173,
				32,
				1,
				173,
				66,
				32,
				134,
				132,
				32,
				2,
				173,
				32,
				3,
				173,
				66,
				32,
				134,
				132,
				126,
				34,
				4,
				66,
				32,
				135,
				167,
				36,
				0,
				32,
				4,
				167,
				11,
				36,
				1,
				1,
				126,
				32,
				0,
				173,
				32,
				1,
				173,
				66,
				32,
				134,
				132,
				32,
				2,
				173,
				32,
				3,
				173,
				66,
				32,
				134,
				132,
				127,
				34,
				4,
				66,
				32,
				135,
				167,
				36,
				0,
				32,
				4,
				167,
				11,
				36,
				1,
				1,
				126,
				32,
				0,
				173,
				32,
				1,
				173,
				66,
				32,
				134,
				132,
				32,
				2,
				173,
				32,
				3,
				173,
				66,
				32,
				134,
				132,
				128,
				34,
				4,
				66,
				32,
				135,
				167,
				36,
				0,
				32,
				4,
				167,
				11,
				36,
				1,
				1,
				126,
				32,
				0,
				173,
				32,
				1,
				173,
				66,
				32,
				134,
				132,
				32,
				2,
				173,
				32,
				3,
				173,
				66,
				32,
				134,
				132,
				129,
				34,
				4,
				66,
				32,
				135,
				167,
				36,
				0,
				32,
				4,
				167,
				11,
				36,
				1,
				1,
				126,
				32,
				0,
				173,
				32,
				1,
				173,
				66,
				32,
				134,
				132,
				32,
				2,
				173,
				32,
				3,
				173,
				66,
				32,
				134,
				132,
				130,
				34,
				4,
				66,
				32,
				135,
				167,
				36,
				0,
				32,
				4,
				167,
				11
			])), {}).exports;
		} catch {}
		/**
		* Constructs a 64 bit two's-complement integer, given its low and high 32 bit values as *signed* integers.
		*  See the from* functions below for more convenient ways of constructing Longs.
		* @exports Long
		* @class A Long class for representing a 64 bit two's-complement integer value.
		* @param {number} low The low (signed) 32 bits of the long
		* @param {number} high The high (signed) 32 bits of the long
		* @param {boolean=} unsigned Whether unsigned or not, defaults to signed
		* @constructor
		*/
		function Long(low, high, unsigned) {
			/**
			* The low 32 bits as a signed value.
			* @type {number}
			*/
			this.low = low | 0;
			/**
			* The high 32 bits as a signed value.
			* @type {number}
			*/
			this.high = high | 0;
			/**
			* Whether unsigned or not.
			* @type {boolean}
			*/
			this.unsigned = !!unsigned;
		}
		/**
		* An indicator used to reliably determine if an object is a Long or not.
		* @type {boolean}
		* @const
		* @private
		*/
		Long.prototype.__isLong__;
		Object.defineProperty(Long.prototype, "__isLong__", { value: true });
		/**
		* @function
		* @param {*} obj Object
		* @returns {boolean}
		* @inner
		*/
		function isLong(obj) {
			return (obj && obj["__isLong__"]) === true;
		}
		/**
		* @function
		* @param {*} value number
		* @returns {number}
		* @inner
		*/
		function ctz32(value) {
			var c = Math.clz32(value & -value);
			return value ? 31 - c : c;
		}
		/**
		* Tests if the specified object is a Long.
		* @function
		* @param {*} obj Object
		* @returns {boolean}
		*/
		Long.isLong = isLong;
		/**
		* A cache of the Long representations of small integer values.
		* @type {!Object}
		* @inner
		*/
		var INT_CACHE = {};
		/**
		* A cache of the Long representations of small unsigned integer values.
		* @type {!Object}
		* @inner
		*/
		var UINT_CACHE = {};
		/**
		* @param {number} value
		* @param {boolean=} unsigned
		* @returns {!Long}
		* @inner
		*/
		function fromInt(value, unsigned) {
			var obj, cachedObj, cache;
			if (unsigned) {
				value >>>= 0;
				if (cache = 0 <= value && value < 256) {
					cachedObj = UINT_CACHE[value];
					if (cachedObj) return cachedObj;
				}
				obj = fromBits(value, 0, true);
				if (cache) UINT_CACHE[value] = obj;
				return obj;
			} else {
				value |= 0;
				if (cache = -128 <= value && value < 128) {
					cachedObj = INT_CACHE[value];
					if (cachedObj) return cachedObj;
				}
				obj = fromBits(value, value < 0 ? -1 : 0, false);
				if (cache) INT_CACHE[value] = obj;
				return obj;
			}
		}
		/**
		* Returns a Long representing the given 32 bit integer value.
		* @function
		* @param {number} value The 32 bit integer in question
		* @param {boolean=} unsigned Whether unsigned or not, defaults to signed
		* @returns {!Long} The corresponding Long value
		*/
		Long.fromInt = fromInt;
		/**
		* @param {number} value
		* @param {boolean=} unsigned
		* @returns {!Long}
		* @inner
		*/
		function fromNumber(value, unsigned) {
			if (isNaN(value)) return unsigned ? UZERO : ZERO;
			if (unsigned) {
				if (value < 0) return UZERO;
				if (value >= TWO_PWR_64_DBL) return MAX_UNSIGNED_VALUE;
			} else {
				if (value <= -TWO_PWR_63_DBL) return MIN_VALUE;
				if (value + 1 >= TWO_PWR_63_DBL) return MAX_VALUE;
			}
			if (value < 0) return fromNumber(-value, unsigned).neg();
			return fromBits(value % TWO_PWR_32_DBL | 0, value / TWO_PWR_32_DBL | 0, unsigned);
		}
		/**
		* Returns a Long representing the given value, provided that it is a finite number. Otherwise, zero is returned.
		* @function
		* @param {number} value The number in question
		* @param {boolean=} unsigned Whether unsigned or not, defaults to signed
		* @returns {!Long} The corresponding Long value
		*/
		Long.fromNumber = fromNumber;
		/**
		* @param {number} lowBits
		* @param {number} highBits
		* @param {boolean=} unsigned
		* @returns {!Long}
		* @inner
		*/
		function fromBits(lowBits, highBits, unsigned) {
			return new Long(lowBits, highBits, unsigned);
		}
		/**
		* Returns a Long representing the 64 bit integer that comes by concatenating the given low and high bits. Each is
		*  assumed to use 32 bits.
		* @function
		* @param {number} lowBits The low 32 bits
		* @param {number} highBits The high 32 bits
		* @param {boolean=} unsigned Whether unsigned or not, defaults to signed
		* @returns {!Long} The corresponding Long value
		*/
		Long.fromBits = fromBits;
		/**
		* @function
		* @param {number} base
		* @param {number} exponent
		* @returns {number}
		* @inner
		*/
		var pow_dbl = Math.pow;
		/**
		* @param {string} str
		* @param {(boolean|number)=} unsigned
		* @param {number=} radix
		* @returns {!Long}
		* @inner
		*/
		function fromString(str, unsigned, radix) {
			if (str.length === 0) throw Error("empty string");
			if (typeof unsigned === "number") {
				radix = unsigned;
				unsigned = false;
			} else unsigned = !!unsigned;
			if (str === "NaN" || str === "Infinity" || str === "+Infinity" || str === "-Infinity") return unsigned ? UZERO : ZERO;
			radix = radix || 10;
			if (radix < 2 || 36 < radix) throw RangeError("radix");
			var p;
			if ((p = str.indexOf("-")) > 0) throw Error("interior hyphen");
			else if (p === 0) return fromString(str.substring(1), unsigned, radix).neg();
			var radixToPower = fromNumber(pow_dbl(radix, 8));
			var result = ZERO;
			for (var i = 0; i < str.length; i += 8) {
				var size = Math.min(8, str.length - i), value = parseInt(str.substring(i, i + size), radix);
				if (size < 8) {
					var power = fromNumber(pow_dbl(radix, size));
					result = result.mul(power).add(fromNumber(value));
				} else {
					result = result.mul(radixToPower);
					result = result.add(fromNumber(value));
				}
			}
			result.unsigned = unsigned;
			return result;
		}
		/**
		* Returns a Long representation of the given string, written using the specified radix.
		* @function
		* @param {string} str The textual representation of the Long
		* @param {(boolean|number)=} unsigned Whether unsigned or not, defaults to signed
		* @param {number=} radix The radix in which the text is written (2-36), defaults to 10
		* @returns {!Long} The corresponding Long value
		*/
		Long.fromString = fromString;
		/**
		* @function
		* @param {!Long|number|string|!{low: number, high: number, unsigned: boolean}} val
		* @param {boolean=} unsigned
		* @returns {!Long}
		* @inner
		*/
		function fromValue(val, unsigned) {
			if (typeof val === "number") return fromNumber(val, unsigned);
			if (typeof val === "string") return fromString(val, unsigned);
			return fromBits(val.low, val.high, typeof unsigned === "boolean" ? unsigned : val.unsigned);
		}
		/**
		* Converts the specified value to a Long using the appropriate from* function for its type.
		* @function
		* @param {!Long|number|bigint|string|!{low: number, high: number, unsigned: boolean}} val Value
		* @param {boolean=} unsigned Whether unsigned or not, defaults to signed
		* @returns {!Long}
		*/
		Long.fromValue = fromValue;
		/**
		* @type {number}
		* @const
		* @inner
		*/
		var TWO_PWR_16_DBL = 65536;
		/**
		* @type {number}
		* @const
		* @inner
		*/
		var TWO_PWR_24_DBL = 1 << 24;
		/**
		* @type {number}
		* @const
		* @inner
		*/
		var TWO_PWR_32_DBL = TWO_PWR_16_DBL * TWO_PWR_16_DBL;
		/**
		* @type {number}
		* @const
		* @inner
		*/
		var TWO_PWR_64_DBL = TWO_PWR_32_DBL * TWO_PWR_32_DBL;
		/**
		* @type {number}
		* @const
		* @inner
		*/
		var TWO_PWR_63_DBL = TWO_PWR_64_DBL / 2;
		/**
		* @type {!Long}
		* @const
		* @inner
		*/
		var TWO_PWR_24 = fromInt(TWO_PWR_24_DBL);
		/**
		* @type {!Long}
		* @inner
		*/
		var ZERO = fromInt(0);
		/**
		* Signed zero.
		* @type {!Long}
		*/
		Long.ZERO = ZERO;
		/**
		* @type {!Long}
		* @inner
		*/
		var UZERO = fromInt(0, true);
		/**
		* Unsigned zero.
		* @type {!Long}
		*/
		Long.UZERO = UZERO;
		/**
		* @type {!Long}
		* @inner
		*/
		var ONE = fromInt(1);
		/**
		* Signed one.
		* @type {!Long}
		*/
		Long.ONE = ONE;
		/**
		* @type {!Long}
		* @inner
		*/
		var UONE = fromInt(1, true);
		/**
		* Unsigned one.
		* @type {!Long}
		*/
		Long.UONE = UONE;
		/**
		* @type {!Long}
		* @inner
		*/
		var NEG_ONE = fromInt(-1);
		/**
		* Signed negative one.
		* @type {!Long}
		*/
		Long.NEG_ONE = NEG_ONE;
		/**
		* @type {!Long}
		* @inner
		*/
		var MAX_VALUE = fromBits(-1, 2147483647, false);
		/**
		* Maximum signed value.
		* @type {!Long}
		*/
		Long.MAX_VALUE = MAX_VALUE;
		/**
		* @type {!Long}
		* @inner
		*/
		var MAX_UNSIGNED_VALUE = fromBits(-1, -1, true);
		/**
		* Maximum unsigned value.
		* @type {!Long}
		*/
		Long.MAX_UNSIGNED_VALUE = MAX_UNSIGNED_VALUE;
		/**
		* @type {!Long}
		* @inner
		*/
		var MIN_VALUE = fromBits(0, -2147483648, false);
		/**
		* Minimum signed value.
		* @type {!Long}
		*/
		Long.MIN_VALUE = MIN_VALUE;
		/**
		* @alias Long.prototype
		* @inner
		*/
		var LongPrototype = Long.prototype;
		/**
		* Converts the Long to a 32 bit integer, assuming it is a 32 bit integer.
		* @this {!Long}
		* @returns {number}
		*/
		LongPrototype.toInt = function toInt() {
			return this.unsigned ? this.low >>> 0 : this.low;
		};
		/**
		* Converts the Long to a the nearest floating-point representation of this value (double, 53 bit mantissa).
		* @this {!Long}
		* @returns {number}
		*/
		LongPrototype.toNumber = function toNumber() {
			if (this.unsigned) return (this.high >>> 0) * TWO_PWR_32_DBL + (this.low >>> 0);
			return this.high * TWO_PWR_32_DBL + (this.low >>> 0);
		};
		/**
		* Converts the Long to a string written in the specified radix.
		* @this {!Long}
		* @param {number=} radix Radix (2-36), defaults to 10
		* @returns {string}
		* @override
		* @throws {RangeError} If `radix` is out of range
		*/
		LongPrototype.toString = function toString(radix) {
			radix = radix || 10;
			if (radix < 2 || 36 < radix) throw RangeError("radix");
			if (this.isZero()) return "0";
			if (this.isNegative()) {
				if (this.eq(MIN_VALUE)) {
					var radixLong = fromNumber(radix), div = this.div(radixLong), rem1 = div.mul(radixLong).sub(this);
					return div.toString(radix) + rem1.toInt().toString(radix);
				} else return "-" + this.neg().toString(radix);
			}
			var radixToPower = fromNumber(pow_dbl(radix, 6), this.unsigned), rem = this;
			var result = "";
			while (true) {
				var remDiv = rem.div(radixToPower), digits = (rem.sub(remDiv.mul(radixToPower)).toInt() >>> 0).toString(radix);
				rem = remDiv;
				if (rem.isZero()) return digits + result;
				else {
					while (digits.length < 6) digits = "0" + digits;
					result = "" + digits + result;
				}
			}
		};
		/**
		* Gets the high 32 bits as a signed integer.
		* @this {!Long}
		* @returns {number} Signed high bits
		*/
		LongPrototype.getHighBits = function getHighBits() {
			return this.high;
		};
		/**
		* Gets the high 32 bits as an unsigned integer.
		* @this {!Long}
		* @returns {number} Unsigned high bits
		*/
		LongPrototype.getHighBitsUnsigned = function getHighBitsUnsigned() {
			return this.high >>> 0;
		};
		/**
		* Gets the low 32 bits as a signed integer.
		* @this {!Long}
		* @returns {number} Signed low bits
		*/
		LongPrototype.getLowBits = function getLowBits() {
			return this.low;
		};
		/**
		* Gets the low 32 bits as an unsigned integer.
		* @this {!Long}
		* @returns {number} Unsigned low bits
		*/
		LongPrototype.getLowBitsUnsigned = function getLowBitsUnsigned() {
			return this.low >>> 0;
		};
		/**
		* Gets the number of bits needed to represent the absolute value of this Long.
		* @this {!Long}
		* @returns {number}
		*/
		LongPrototype.getNumBitsAbs = function getNumBitsAbs() {
			if (this.isNegative()) return this.eq(MIN_VALUE) ? 64 : this.neg().getNumBitsAbs();
			var val = this.high != 0 ? this.high : this.low;
			for (var bit = 31; bit > 0; bit--) if ((val & 1 << bit) != 0) break;
			return this.high != 0 ? bit + 33 : bit + 1;
		};
		/**
		* Tests if this Long can be safely represented as a JavaScript number.
		* @this {!Long}
		* @returns {boolean}
		*/
		LongPrototype.isSafeInteger = function isSafeInteger() {
			var top11Bits = this.high >> 21;
			if (!top11Bits) return true;
			if (this.unsigned) return false;
			return top11Bits === -1 && !(this.low === 0 && this.high === -2097152);
		};
		/**
		* Tests if this Long's value equals zero.
		* @this {!Long}
		* @returns {boolean}
		*/
		LongPrototype.isZero = function isZero() {
			return this.high === 0 && this.low === 0;
		};
		/**
		* Tests if this Long's value equals zero. This is an alias of {@link Long#isZero}.
		* @returns {boolean}
		*/
		LongPrototype.eqz = LongPrototype.isZero;
		/**
		* Tests if this Long's value is negative.
		* @this {!Long}
		* @returns {boolean}
		*/
		LongPrototype.isNegative = function isNegative() {
			return !this.unsigned && this.high < 0;
		};
		/**
		* Tests if this Long's value is positive or zero.
		* @this {!Long}
		* @returns {boolean}
		*/
		LongPrototype.isPositive = function isPositive() {
			return this.unsigned || this.high >= 0;
		};
		/**
		* Tests if this Long's value is odd.
		* @this {!Long}
		* @returns {boolean}
		*/
		LongPrototype.isOdd = function isOdd() {
			return (this.low & 1) === 1;
		};
		/**
		* Tests if this Long's value is even.
		* @this {!Long}
		* @returns {boolean}
		*/
		LongPrototype.isEven = function isEven() {
			return (this.low & 1) === 0;
		};
		/**
		* Tests if this Long's value equals the specified's.
		* @this {!Long}
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.equals = function equals(other) {
			if (!isLong(other)) other = fromValue(other);
			if (this.unsigned !== other.unsigned && this.high >>> 31 === 1 && other.high >>> 31 === 1) return false;
			return this.high === other.high && this.low === other.low;
		};
		/**
		* Tests if this Long's value equals the specified's. This is an alias of {@link Long#equals}.
		* @function
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.eq = LongPrototype.equals;
		/**
		* Tests if this Long's value differs from the specified's.
		* @this {!Long}
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.notEquals = function notEquals(other) {
			return !this.eq(other);
		};
		/**
		* Tests if this Long's value differs from the specified's. This is an alias of {@link Long#notEquals}.
		* @function
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.neq = LongPrototype.notEquals;
		/**
		* Tests if this Long's value differs from the specified's. This is an alias of {@link Long#notEquals}.
		* @function
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.ne = LongPrototype.notEquals;
		/**
		* Tests if this Long's value is less than the specified's.
		* @this {!Long}
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.lessThan = function lessThan(other) {
			return this.comp(other) < 0;
		};
		/**
		* Tests if this Long's value is less than the specified's. This is an alias of {@link Long#lessThan}.
		* @function
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.lt = LongPrototype.lessThan;
		/**
		* Tests if this Long's value is less than or equal the specified's.
		* @this {!Long}
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.lessThanOrEqual = function lessThanOrEqual(other) {
			return this.comp(other) <= 0;
		};
		/**
		* Tests if this Long's value is less than or equal the specified's. This is an alias of {@link Long#lessThanOrEqual}.
		* @function
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.lte = LongPrototype.lessThanOrEqual;
		/**
		* Tests if this Long's value is less than or equal the specified's. This is an alias of {@link Long#lessThanOrEqual}.
		* @function
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.le = LongPrototype.lessThanOrEqual;
		/**
		* Tests if this Long's value is greater than the specified's.
		* @this {!Long}
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.greaterThan = function greaterThan(other) {
			return this.comp(other) > 0;
		};
		/**
		* Tests if this Long's value is greater than the specified's. This is an alias of {@link Long#greaterThan}.
		* @function
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.gt = LongPrototype.greaterThan;
		/**
		* Tests if this Long's value is greater than or equal the specified's.
		* @this {!Long}
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.greaterThanOrEqual = function greaterThanOrEqual(other) {
			return this.comp(other) >= 0;
		};
		/**
		* Tests if this Long's value is greater than or equal the specified's. This is an alias of {@link Long#greaterThanOrEqual}.
		* @function
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.gte = LongPrototype.greaterThanOrEqual;
		/**
		* Tests if this Long's value is greater than or equal the specified's. This is an alias of {@link Long#greaterThanOrEqual}.
		* @function
		* @param {!Long|number|bigint|string} other Other value
		* @returns {boolean}
		*/
		LongPrototype.ge = LongPrototype.greaterThanOrEqual;
		/**
		* Compares this Long's value with the specified's.
		* @this {!Long}
		* @param {!Long|number|bigint|string} other Other value
		* @returns {number} 0 if they are the same, 1 if the this is greater and -1
		*  if the given one is greater
		*/
		LongPrototype.compare = function compare(other) {
			if (!isLong(other)) other = fromValue(other);
			if (this.eq(other)) return 0;
			var thisNeg = this.isNegative(), otherNeg = other.isNegative();
			if (thisNeg && !otherNeg) return -1;
			if (!thisNeg && otherNeg) return 1;
			if (!this.unsigned) return this.sub(other).isNegative() ? -1 : 1;
			return other.high >>> 0 > this.high >>> 0 || other.high === this.high && other.low >>> 0 > this.low >>> 0 ? -1 : 1;
		};
		/**
		* Compares this Long's value with the specified's. This is an alias of {@link Long#compare}.
		* @function
		* @param {!Long|number|bigint|string} other Other value
		* @returns {number} 0 if they are the same, 1 if the this is greater and -1
		*  if the given one is greater
		*/
		LongPrototype.comp = LongPrototype.compare;
		/**
		* Negates this Long's value.
		* @this {!Long}
		* @returns {!Long} Negated Long
		*/
		LongPrototype.negate = function negate() {
			if (!this.unsigned && this.eq(MIN_VALUE)) return MIN_VALUE;
			return this.not().add(ONE);
		};
		/**
		* Negates this Long's value. This is an alias of {@link Long#negate}.
		* @function
		* @returns {!Long} Negated Long
		*/
		LongPrototype.neg = LongPrototype.negate;
		/**
		* Returns the sum of this and the specified Long.
		* @this {!Long}
		* @param {!Long|number|bigint|string} addend Addend
		* @returns {!Long} Sum
		*/
		LongPrototype.add = function add(addend) {
			if (!isLong(addend)) addend = fromValue(addend);
			var a48 = this.high >>> 16;
			var a32 = this.high & 65535;
			var a16 = this.low >>> 16;
			var a00 = this.low & 65535;
			var b48 = addend.high >>> 16;
			var b32 = addend.high & 65535;
			var b16 = addend.low >>> 16;
			var b00 = addend.low & 65535;
			var c48 = 0, c32 = 0, c16 = 0, c00 = 0;
			c00 += a00 + b00;
			c16 += c00 >>> 16;
			c00 &= 65535;
			c16 += a16 + b16;
			c32 += c16 >>> 16;
			c16 &= 65535;
			c32 += a32 + b32;
			c48 += c32 >>> 16;
			c32 &= 65535;
			c48 += a48 + b48;
			c48 &= 65535;
			return fromBits(c16 << 16 | c00, c48 << 16 | c32, this.unsigned);
		};
		/**
		* Returns the difference of this and the specified Long.
		* @this {!Long}
		* @param {!Long|number|bigint|string} subtrahend Subtrahend
		* @returns {!Long} Difference
		*/
		LongPrototype.subtract = function subtract(subtrahend) {
			if (!isLong(subtrahend)) subtrahend = fromValue(subtrahend);
			return this.add(subtrahend.neg());
		};
		/**
		* Returns the difference of this and the specified Long. This is an alias of {@link Long#subtract}.
		* @function
		* @param {!Long|number|bigint|string} subtrahend Subtrahend
		* @returns {!Long} Difference
		*/
		LongPrototype.sub = LongPrototype.subtract;
		/**
		* Returns the product of this and the specified Long.
		* @this {!Long}
		* @param {!Long|number|bigint|string} multiplier Multiplier
		* @returns {!Long} Product
		*/
		LongPrototype.multiply = function multiply(multiplier) {
			if (this.isZero()) return this;
			if (!isLong(multiplier)) multiplier = fromValue(multiplier);
			if (wasm) return fromBits(wasm["mul"](this.low, this.high, multiplier.low, multiplier.high), wasm["get_high"](), this.unsigned);
			if (multiplier.isZero()) return this.unsigned ? UZERO : ZERO;
			if (this.eq(MIN_VALUE)) return multiplier.isOdd() ? MIN_VALUE : ZERO;
			if (multiplier.eq(MIN_VALUE)) return this.isOdd() ? MIN_VALUE : ZERO;
			if (this.isNegative()) {
				if (multiplier.isNegative()) return this.neg().mul(multiplier.neg());
				else return this.neg().mul(multiplier).neg();
			} else if (multiplier.isNegative()) return this.mul(multiplier.neg()).neg();
			if (this.lt(TWO_PWR_24) && multiplier.lt(TWO_PWR_24)) return fromNumber(this.toNumber() * multiplier.toNumber(), this.unsigned);
			var a48 = this.high >>> 16;
			var a32 = this.high & 65535;
			var a16 = this.low >>> 16;
			var a00 = this.low & 65535;
			var b48 = multiplier.high >>> 16;
			var b32 = multiplier.high & 65535;
			var b16 = multiplier.low >>> 16;
			var b00 = multiplier.low & 65535;
			var c48 = 0, c32 = 0, c16 = 0, c00 = 0;
			c00 += a00 * b00;
			c16 += c00 >>> 16;
			c00 &= 65535;
			c16 += a16 * b00;
			c32 += c16 >>> 16;
			c16 &= 65535;
			c16 += a00 * b16;
			c32 += c16 >>> 16;
			c16 &= 65535;
			c32 += a32 * b00;
			c48 += c32 >>> 16;
			c32 &= 65535;
			c32 += a16 * b16;
			c48 += c32 >>> 16;
			c32 &= 65535;
			c32 += a00 * b32;
			c48 += c32 >>> 16;
			c32 &= 65535;
			c48 += a48 * b00 + a32 * b16 + a16 * b32 + a00 * b48;
			c48 &= 65535;
			return fromBits(c16 << 16 | c00, c48 << 16 | c32, this.unsigned);
		};
		/**
		* Returns the product of this and the specified Long. This is an alias of {@link Long#multiply}.
		* @function
		* @param {!Long|number|bigint|string} multiplier Multiplier
		* @returns {!Long} Product
		*/
		LongPrototype.mul = LongPrototype.multiply;
		/**
		* Returns this Long divided by the specified. The result is signed if this Long is signed or
		*  unsigned if this Long is unsigned.
		* @this {!Long}
		* @param {!Long|number|bigint|string} divisor Divisor
		* @returns {!Long} Quotient
		*/
		LongPrototype.divide = function divide(divisor) {
			if (!isLong(divisor)) divisor = fromValue(divisor);
			if (divisor.isZero()) throw Error("division by zero");
			if (wasm) {
				if (!this.unsigned && this.high === -2147483648 && divisor.low === -1 && divisor.high === -1) return this;
				return fromBits((this.unsigned ? wasm["div_u"] : wasm["div_s"])(this.low, this.high, divisor.low, divisor.high), wasm["get_high"](), this.unsigned);
			}
			if (this.isZero()) return this.unsigned ? UZERO : ZERO;
			var approx, rem, res;
			if (!this.unsigned) {
				if (this.eq(MIN_VALUE)) {
					if (divisor.eq(ONE) || divisor.eq(NEG_ONE)) return MIN_VALUE;
					else if (divisor.eq(MIN_VALUE)) return ONE;
					else {
						approx = this.shr(1).div(divisor).shl(1);
						if (approx.eq(ZERO)) return divisor.isNegative() ? ONE : NEG_ONE;
						else {
							rem = this.sub(divisor.mul(approx));
							res = approx.add(rem.div(divisor));
							return res;
						}
					}
				} else if (divisor.eq(MIN_VALUE)) return this.unsigned ? UZERO : ZERO;
				if (this.isNegative()) {
					if (divisor.isNegative()) return this.neg().div(divisor.neg());
					return this.neg().div(divisor).neg();
				} else if (divisor.isNegative()) return this.div(divisor.neg()).neg();
				res = ZERO;
			} else {
				if (!divisor.unsigned) divisor = divisor.toUnsigned();
				if (divisor.gt(this)) return UZERO;
				if (divisor.gt(this.shru(1))) return UONE;
				res = UZERO;
			}
			rem = this;
			while (rem.gte(divisor)) {
				approx = Math.max(1, Math.floor(rem.toNumber() / divisor.toNumber()));
				var log2 = Math.ceil(Math.log(approx) / Math.LN2), delta = log2 <= 48 ? 1 : pow_dbl(2, log2 - 48), approxRes = fromNumber(approx), approxRem = approxRes.mul(divisor);
				while (approxRem.isNegative() || approxRem.gt(rem)) {
					approx -= delta;
					approxRes = fromNumber(approx, this.unsigned);
					approxRem = approxRes.mul(divisor);
				}
				if (approxRes.isZero()) approxRes = ONE;
				res = res.add(approxRes);
				rem = rem.sub(approxRem);
			}
			return res;
		};
		/**
		* Returns this Long divided by the specified. This is an alias of {@link Long#divide}.
		* @function
		* @param {!Long|number|bigint|string} divisor Divisor
		* @returns {!Long} Quotient
		*/
		LongPrototype.div = LongPrototype.divide;
		/**
		* Returns this Long modulo the specified.
		* @this {!Long}
		* @param {!Long|number|bigint|string} divisor Divisor
		* @returns {!Long} Remainder
		*/
		LongPrototype.modulo = function modulo(divisor) {
			if (!isLong(divisor)) divisor = fromValue(divisor);
			if (wasm) return fromBits((this.unsigned ? wasm["rem_u"] : wasm["rem_s"])(this.low, this.high, divisor.low, divisor.high), wasm["get_high"](), this.unsigned);
			return this.sub(this.div(divisor).mul(divisor));
		};
		/**
		* Returns this Long modulo the specified. This is an alias of {@link Long#modulo}.
		* @function
		* @param {!Long|number|bigint|string} divisor Divisor
		* @returns {!Long} Remainder
		*/
		LongPrototype.mod = LongPrototype.modulo;
		/**
		* Returns this Long modulo the specified. This is an alias of {@link Long#modulo}.
		* @function
		* @param {!Long|number|bigint|string} divisor Divisor
		* @returns {!Long} Remainder
		*/
		LongPrototype.rem = LongPrototype.modulo;
		/**
		* Returns the bitwise NOT of this Long.
		* @this {!Long}
		* @returns {!Long}
		*/
		LongPrototype.not = function not() {
			return fromBits(~this.low, ~this.high, this.unsigned);
		};
		/**
		* Returns count leading zeros of this Long.
		* @this {!Long}
		* @returns {!number}
		*/
		LongPrototype.countLeadingZeros = function countLeadingZeros() {
			return this.high ? Math.clz32(this.high) : Math.clz32(this.low) + 32;
		};
		/**
		* Returns count leading zeros. This is an alias of {@link Long#countLeadingZeros}.
		* @function
		* @param {!Long}
		* @returns {!number}
		*/
		LongPrototype.clz = LongPrototype.countLeadingZeros;
		/**
		* Returns count trailing zeros of this Long.
		* @this {!Long}
		* @returns {!number}
		*/
		LongPrototype.countTrailingZeros = function countTrailingZeros() {
			return this.low ? ctz32(this.low) : ctz32(this.high) + 32;
		};
		/**
		* Returns count trailing zeros. This is an alias of {@link Long#countTrailingZeros}.
		* @function
		* @param {!Long}
		* @returns {!number}
		*/
		LongPrototype.ctz = LongPrototype.countTrailingZeros;
		/**
		* Returns the bitwise AND of this Long and the specified.
		* @this {!Long}
		* @param {!Long|number|bigint|string} other Other Long
		* @returns {!Long}
		*/
		LongPrototype.and = function and(other) {
			if (!isLong(other)) other = fromValue(other);
			return fromBits(this.low & other.low, this.high & other.high, this.unsigned);
		};
		/**
		* Returns the bitwise OR of this Long and the specified.
		* @this {!Long}
		* @param {!Long|number|bigint|string} other Other Long
		* @returns {!Long}
		*/
		LongPrototype.or = function or(other) {
			if (!isLong(other)) other = fromValue(other);
			return fromBits(this.low | other.low, this.high | other.high, this.unsigned);
		};
		/**
		* Returns the bitwise XOR of this Long and the given one.
		* @this {!Long}
		* @param {!Long|number|bigint|string} other Other Long
		* @returns {!Long}
		*/
		LongPrototype.xor = function xor(other) {
			if (!isLong(other)) other = fromValue(other);
			return fromBits(this.low ^ other.low, this.high ^ other.high, this.unsigned);
		};
		/**
		* Returns this Long with bits shifted to the left by the given amount.
		* @this {!Long}
		* @param {number|!Long} numBits Number of bits
		* @returns {!Long} Shifted Long
		*/
		LongPrototype.shiftLeft = function shiftLeft(numBits) {
			if (isLong(numBits)) numBits = numBits.toInt();
			if ((numBits &= 63) === 0) return this;
			else if (numBits < 32) return fromBits(this.low << numBits, this.high << numBits | this.low >>> 32 - numBits, this.unsigned);
			else return fromBits(0, this.low << numBits - 32, this.unsigned);
		};
		/**
		* Returns this Long with bits shifted to the left by the given amount. This is an alias of {@link Long#shiftLeft}.
		* @function
		* @param {number|!Long} numBits Number of bits
		* @returns {!Long} Shifted Long
		*/
		LongPrototype.shl = LongPrototype.shiftLeft;
		/**
		* Returns this Long with bits arithmetically shifted to the right by the given amount.
		* @this {!Long}
		* @param {number|!Long} numBits Number of bits
		* @returns {!Long} Shifted Long
		*/
		LongPrototype.shiftRight = function shiftRight(numBits) {
			if (isLong(numBits)) numBits = numBits.toInt();
			if ((numBits &= 63) === 0) return this;
			else if (numBits < 32) return fromBits(this.low >>> numBits | this.high << 32 - numBits, this.high >> numBits, this.unsigned);
			else return fromBits(this.high >> numBits - 32, this.high >= 0 ? 0 : -1, this.unsigned);
		};
		/**
		* Returns this Long with bits arithmetically shifted to the right by the given amount. This is an alias of {@link Long#shiftRight}.
		* @function
		* @param {number|!Long} numBits Number of bits
		* @returns {!Long} Shifted Long
		*/
		LongPrototype.shr = LongPrototype.shiftRight;
		/**
		* Returns this Long with bits logically shifted to the right by the given amount.
		* @this {!Long}
		* @param {number|!Long} numBits Number of bits
		* @returns {!Long} Shifted Long
		*/
		LongPrototype.shiftRightUnsigned = function shiftRightUnsigned(numBits) {
			if (isLong(numBits)) numBits = numBits.toInt();
			if ((numBits &= 63) === 0) return this;
			if (numBits < 32) return fromBits(this.low >>> numBits | this.high << 32 - numBits, this.high >>> numBits, this.unsigned);
			if (numBits === 32) return fromBits(this.high, 0, this.unsigned);
			return fromBits(this.high >>> numBits - 32, 0, this.unsigned);
		};
		/**
		* Returns this Long with bits logically shifted to the right by the given amount. This is an alias of {@link Long#shiftRightUnsigned}.
		* @function
		* @param {number|!Long} numBits Number of bits
		* @returns {!Long} Shifted Long
		*/
		LongPrototype.shru = LongPrototype.shiftRightUnsigned;
		/**
		* Returns this Long with bits logically shifted to the right by the given amount. This is an alias of {@link Long#shiftRightUnsigned}.
		* @function
		* @param {number|!Long} numBits Number of bits
		* @returns {!Long} Shifted Long
		*/
		LongPrototype.shr_u = LongPrototype.shiftRightUnsigned;
		/**
		* Returns this Long with bits rotated to the left by the given amount.
		* @this {!Long}
		* @param {number|!Long} numBits Number of bits
		* @returns {!Long} Rotated Long
		*/
		LongPrototype.rotateLeft = function rotateLeft(numBits) {
			var b;
			if (isLong(numBits)) numBits = numBits.toInt();
			if ((numBits &= 63) === 0) return this;
			if (numBits === 32) return fromBits(this.high, this.low, this.unsigned);
			if (numBits < 32) {
				b = 32 - numBits;
				return fromBits(this.low << numBits | this.high >>> b, this.high << numBits | this.low >>> b, this.unsigned);
			}
			numBits -= 32;
			b = 32 - numBits;
			return fromBits(this.high << numBits | this.low >>> b, this.low << numBits | this.high >>> b, this.unsigned);
		};
		/**
		* Returns this Long with bits rotated to the left by the given amount. This is an alias of {@link Long#rotateLeft}.
		* @function
		* @param {number|!Long} numBits Number of bits
		* @returns {!Long} Rotated Long
		*/
		LongPrototype.rotl = LongPrototype.rotateLeft;
		/**
		* Returns this Long with bits rotated to the right by the given amount.
		* @this {!Long}
		* @param {number|!Long} numBits Number of bits
		* @returns {!Long} Rotated Long
		*/
		LongPrototype.rotateRight = function rotateRight(numBits) {
			var b;
			if (isLong(numBits)) numBits = numBits.toInt();
			if ((numBits &= 63) === 0) return this;
			if (numBits === 32) return fromBits(this.high, this.low, this.unsigned);
			if (numBits < 32) {
				b = 32 - numBits;
				return fromBits(this.high << b | this.low >>> numBits, this.low << b | this.high >>> numBits, this.unsigned);
			}
			numBits -= 32;
			b = 32 - numBits;
			return fromBits(this.low << b | this.high >>> numBits, this.high << b | this.low >>> numBits, this.unsigned);
		};
		/**
		* Returns this Long with bits rotated to the right by the given amount. This is an alias of {@link Long#rotateRight}.
		* @function
		* @param {number|!Long} numBits Number of bits
		* @returns {!Long} Rotated Long
		*/
		LongPrototype.rotr = LongPrototype.rotateRight;
		/**
		* Converts this Long to signed.
		* @this {!Long}
		* @returns {!Long} Signed long
		*/
		LongPrototype.toSigned = function toSigned() {
			if (!this.unsigned) return this;
			return fromBits(this.low, this.high, false);
		};
		/**
		* Converts this Long to unsigned.
		* @this {!Long}
		* @returns {!Long} Unsigned long
		*/
		LongPrototype.toUnsigned = function toUnsigned() {
			if (this.unsigned) return this;
			return fromBits(this.low, this.high, true);
		};
		/**
		* Converts this Long to its byte representation.
		* @param {boolean=} le Whether little or big endian, defaults to big endian
		* @this {!Long}
		* @returns {!Array.<number>} Byte representation
		*/
		LongPrototype.toBytes = function toBytes(le) {
			return le ? this.toBytesLE() : this.toBytesBE();
		};
		/**
		* Converts this Long to its little endian byte representation.
		* @this {!Long}
		* @returns {!Array.<number>} Little endian byte representation
		*/
		LongPrototype.toBytesLE = function toBytesLE() {
			var hi = this.high, lo = this.low;
			return [
				lo & 255,
				lo >>> 8 & 255,
				lo >>> 16 & 255,
				lo >>> 24,
				hi & 255,
				hi >>> 8 & 255,
				hi >>> 16 & 255,
				hi >>> 24
			];
		};
		/**
		* Converts this Long to its big endian byte representation.
		* @this {!Long}
		* @returns {!Array.<number>} Big endian byte representation
		*/
		LongPrototype.toBytesBE = function toBytesBE() {
			var hi = this.high, lo = this.low;
			return [
				hi >>> 24,
				hi >>> 16 & 255,
				hi >>> 8 & 255,
				hi & 255,
				lo >>> 24,
				lo >>> 16 & 255,
				lo >>> 8 & 255,
				lo & 255
			];
		};
		/**
		* Creates a Long from its byte representation.
		* @param {!Array.<number>} bytes Byte representation
		* @param {boolean=} unsigned Whether unsigned or not, defaults to signed
		* @param {boolean=} le Whether little or big endian, defaults to big endian
		* @returns {Long} The corresponding Long value
		*/
		Long.fromBytes = function fromBytes(bytes, unsigned, le) {
			return le ? Long.fromBytesLE(bytes, unsigned) : Long.fromBytesBE(bytes, unsigned);
		};
		/**
		* Creates a Long from its little endian byte representation.
		* @param {!Array.<number>} bytes Little endian byte representation
		* @param {boolean=} unsigned Whether unsigned or not, defaults to signed
		* @returns {Long} The corresponding Long value
		*/
		Long.fromBytesLE = function fromBytesLE(bytes, unsigned) {
			return new Long(bytes[0] | bytes[1] << 8 | bytes[2] << 16 | bytes[3] << 24, bytes[4] | bytes[5] << 8 | bytes[6] << 16 | bytes[7] << 24, unsigned);
		};
		/**
		* Creates a Long from its big endian byte representation.
		* @param {!Array.<number>} bytes Big endian byte representation
		* @param {boolean=} unsigned Whether unsigned or not, defaults to signed
		* @returns {Long} The corresponding Long value
		*/
		Long.fromBytesBE = function fromBytesBE(bytes, unsigned) {
			return new Long(bytes[4] << 24 | bytes[5] << 16 | bytes[6] << 8 | bytes[7], bytes[0] << 24 | bytes[1] << 16 | bytes[2] << 8 | bytes[3], unsigned);
		};
		if (typeof BigInt === "function") {
			/**
			* Returns a Long representing the given big integer.
			* @function
			* @param {number} value The big integer value
			* @param {boolean=} unsigned Whether unsigned or not, defaults to signed
			* @returns {!Long} The corresponding Long value
			*/
			Long.fromBigInt = function fromBigInt(value, unsigned) {
				return fromBits(Number(BigInt.asIntN(32, value)), Number(BigInt.asIntN(32, value >> BigInt(32))), unsigned);
			};
			Long.fromValue = function fromValueWithBigInt(value, unsigned) {
				if (typeof value === "bigint") return Long.fromBigInt(value, unsigned);
				return fromValue(value, unsigned);
			};
			/**
			* Converts the Long to its big integer representation.
			* @this {!Long}
			* @returns {bigint}
			*/
			LongPrototype.toBigInt = function toBigInt() {
				var lowBigInt = BigInt(this.low >>> 0);
				return BigInt(this.unsigned ? this.high >>> 0 : this.high) << BigInt(32) | lowBigInt;
			};
		}
		_exports.default = Long;
	});
}));
//#endregion
//#region node_modules/protobufjs/src/util/minimal.js
var require_minimal$1 = /* @__PURE__ */ __commonJSMin(((exports) => {
	init_globalthis();
	var util = exports;
	util.asPromise = require_aspromise();
	util.base64 = require_base64();
	util.EventEmitter = require_eventemitter();
	util.float = require_float();
	util.utf8 = require_utf8();
	util.pool = require_pool();
	util.LongBits = require_longbits();
	/**
	* Tests if the specified key can affect object prototypes.
	* @memberof util
	* @param {string} key Key to test
	* @returns {boolean} `true` if the key is unsafe
	*/
	function isUnsafeProperty(key) {
		return key === "__proto__" || key === "prototype" || key === "constructor";
	}
	util.isUnsafeProperty = isUnsafeProperty;
	/**
	* Whether running within node or not.
	* @memberof util
	* @type {boolean}
	*/
	util.isNode = Boolean(typeof globalthis_default !== "undefined" && globalthis_default && globalthis_default.process && globalthis_default.process.versions && globalthis_default.process.versions.node);
	/**
	* Global object reference.
	* @memberof util
	* @type {Object}
	*/
	util.global = util.isNode && globalthis_default || typeof window !== "undefined" && window || typeof self !== "undefined" && self || typeof globalThis !== "undefined" && globalThis || exports;
	/**
	* An immuable empty array.
	* @memberof util
	* @type {Array.<*>}
	* @const
	*/
	util.emptyArray = Object.freeze ? Object.freeze([]) : /* istanbul ignore next */ [];
	/**
	* An immutable empty object.
	* @type {Object}
	* @const
	*/
	util.emptyObject = Object.freeze ? Object.freeze({}) : /* istanbul ignore next */ {};
	/**
	* Tests if the specified value is an integer.
	* @function
	* @param {*} value Value to test
	* @returns {boolean} `true` if the value is an integer
	*/
	util.isInteger = Number.isInteger || /* istanbul ignore next */ function isInteger(value) {
		return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
	};
	/**
	* Tests if the specified value is a string.
	* @param {*} value Value to test
	* @returns {boolean} `true` if the value is a string
	*/
	util.isString = function isString(value) {
		return typeof value === "string" || value instanceof String;
	};
	/**
	* Tests if the specified value is a non-null object.
	* @param {*} value Value to test
	* @returns {boolean} `true` if the value is a non-null object
	*/
	util.isObject = function isObject(value) {
		return value && typeof value === "object";
	};
	/**
	* Checks if a property on a message is considered to be present.
	* This is an alias of {@link util.isSet}.
	* @function
	* @param {Object} obj Plain object or message instance
	* @param {string} prop Property name
	* @returns {boolean} `true` if considered to be present, otherwise `false`
	*/
	util.isset = util.isSet = function isSet(obj, prop) {
		var value = obj[prop];
		if (value != null && Object.hasOwnProperty.call(obj, prop)) return typeof value !== "object" || (Array.isArray(value) ? value.length : Object.keys(value).length) > 0;
		return false;
	};
	/**
	* Any compatible Buffer instance.
	* This is a minimal stand-alone definition of a Buffer instance. The actual type is that exported by node's typings.
	* @interface Buffer
	* @extends Uint8Array
	*/
	/**
	* Node's Buffer class if available.
	* @type {Constructor<Buffer>}
	*/
	util.Buffer = (function() {
		try {
			var Buffer = util.global.Buffer;
			return Buffer.prototype.utf8Write || util.isNode ? Buffer : /* istanbul ignore next */ null;
		} catch (e) {
			/* istanbul ignore next */
			return null;
		}
	})();
	/**
	* Creates a new buffer of whatever type supported by the environment.
	* @param {number|number[]} [sizeOrArray=0] Buffer size or number array
	* @returns {Uint8Array|Buffer} Buffer
	*/
	util.newBuffer = function newBuffer(sizeOrArray) {
		var Buffer = util.Buffer;
		/* istanbul ignore next */
		return typeof sizeOrArray === "number" ? Buffer ? Buffer.allocUnsafe(sizeOrArray) : new Uint8Array(sizeOrArray) : Buffer ? Buffer.from(sizeOrArray) : new Uint8Array(sizeOrArray);
	};
	/**
	* Prepends a raw field tag to raw field data.
	* @param {number} id Field id
	* @param {number} wireType Wire type
	* @param {Uint8Array} data Raw field data
	* @returns {Uint8Array|Buffer} Raw field bytes
	* @ignore
	*/
	util.rawField = function rawField(id, wireType, data) {
		var out = [], tag = id << 3 | wireType;
		tag >>>= 0;
		while (tag > 127) {
			out.push(tag & 127 | 128);
			tag >>>= 7;
		}
		out.push(tag);
		for (var i = 0; i < data.length; ++i) out.push(data[i]);
		return util.newBuffer(out);
	};
	/**
	* Array implementation used in the browser.
	* @type {Constructor<Uint8Array>}
	* @deprecated Use `Uint8Array` instead.
	*/
	util.Array = Uint8Array;
	/**
	* Any compatible Long instance.
	* This is a minimal stand-alone definition of a Long instance. The actual type is that exported by long.js.
	* @interface Long
	* @property {number} low Low bits
	* @property {number} high High bits
	* @property {boolean} unsigned Whether unsigned or not
	*/
	/**
	* Long.js's Long class if available.
	* @type {Constructor<Long>}
	*/
	util.Long = util.global.dcodeIO && /* istanbul ignore next */ util.global.dcodeIO.Long || /* istanbul ignore next */ util.global.Long || (function() {
		try {
			var Long = require_umd();
			return Long && Long.isLong ? Long : null;
		} catch (e) {
			/* istanbul ignore next */
			return null;
		}
	})();
	/**
	* Regular expression used to verify 2 bit (`bool`) map keys.
	* @type {RegExp}
	* @const
	*/
	util.key2Re = /^(?:true|false|0|1)$/;
	/**
	* Regular expression used to verify 32 bit (`int32` etc.) map keys.
	* @type {RegExp}
	* @const
	*/
	util.key32Re = /^-?(?:0|[1-9][0-9]*)$/;
	/**
	* Regular expression used to verify 64 bit (`int64` etc.) map keys.
	* @type {RegExp}
	* @const
	*/
	util.key64Re = /^(?:[\x00-\xff]{8}|-?(?:0|[1-9][0-9]*))$/;
	/**
	* Converts a number or long to an 8 characters long hash string.
	* @param {Long|number} value Value to convert
	* @returns {string} Hash
	*/
	util.longToHash = function longToHash(value) {
		return value ? util.LongBits.from(value).toHash() : util.LongBits.zeroHash;
	};
	/**
	* Converts an 8 characters long hash string to a long or number.
	* @param {string} hash Hash
	* @param {boolean} [unsigned=false] Whether unsigned or not
	* @returns {Long|number} Original value
	*/
	util.longFromHash = function longFromHash(hash, unsigned) {
		var bits = util.LongBits.fromHash(hash);
		if (util.Long) return util.Long.fromBits(bits.lo, bits.hi, unsigned);
		return bits.toNumber(Boolean(unsigned));
	};
	/**
	* Converts a 64 bit key to a long or number if it is an 8 characters long hash string.
	* @param {string} key Map key
	* @param {boolean} [unsigned=false] Whether unsigned or not
	* @returns {Long|number|string} Original value
	*/
	util.longFromKey = function longFromKey(key, unsigned) {
		return util.key64Re.test(key) && !util.key32Re.test(key) ? util.longFromHash(key, unsigned) : key;
	};
	/**
	* Converts a boolean key to a boolean value.
	* @param {string} key Map key
	* @returns {boolean} Boolean value
	*/
	util.boolFromKey = function boolFromKey(key) {
		return key === "true" || key === "1";
	};
	/**
	* Merges the properties of the source object into the destination object.
	* @memberof util
	* @param {Object.<string,*>} dst Destination object
	* @param {...(Object.<string,*>|boolean)} src Source objects, optionally followed by an `ifNotSet` flag
	* @returns {Object.<string,*>} Destination object
	*/
	function merge(dst) {
		var ifNotSet = typeof arguments[arguments.length - 1] === "boolean", limit = ifNotSet ? arguments.length - 1 : arguments.length;
		ifNotSet = ifNotSet && arguments[arguments.length - 1];
		for (var a = 1; a < limit; ++a) {
			var src = arguments[a];
			if (!src) continue;
			for (var keys = Object.keys(src), i = 0; i < keys.length; ++i) if (!isUnsafeProperty(keys[i]) && (!ifNotSet || !Object.prototype.hasOwnProperty.call(dst, keys[i]) || dst[keys[i]] === void 0)) dst[keys[i]] = src[keys[i]];
		}
		return dst;
	}
	util.merge = merge;
	/**
	* Schema declaration nesting limit.
	* @memberof util
	* @type {number}
	*/
	util.nestingLimit = 32;
	/**
	* Recursion limit.
	* @memberof util
	* @type {number}
	*/
	util.recursionLimit = 100;
	/**
	* Makes a property safe for assignment as an own property.
	* @memberof util
	* @param {Object.<string,*>} obj Object
	* @param {string} key Property key
	* @param {boolean} [enumerable=true] Whether the property should be enumerable
	* @returns {undefined}
	*/
	util.makeProp = function makeProp(obj, key, enumerable) {
		if (Object.prototype.hasOwnProperty.call(obj, key)) return;
		Object.defineProperty(obj, key, {
			enumerable: enumerable === void 0 ? true : enumerable,
			configurable: true,
			writable: true
		});
	};
	/**
	* Converts the first character of a string to lower case.
	* @param {string} str String to convert
	* @returns {string} Converted string
	*/
	util.lcFirst = function lcFirst(str) {
		return str.charAt(0).toLowerCase() + str.substring(1);
	};
	/**
	* Creates a custom error constructor.
	* @memberof util
	* @param {string} name Error name
	* @returns {Constructor<Error>} Custom error constructor
	*/
	function newError(name) {
		function CustomError(message, properties) {
			if (!(this instanceof CustomError)) return new CustomError(message, properties);
			Object.defineProperty(this, "message", { get: function() {
				return message;
			} });
			/* istanbul ignore next */
			if (Error.captureStackTrace) Error.captureStackTrace(this, CustomError);
			else Object.defineProperty(this, "stack", { value: (/* @__PURE__ */ new Error()).stack || "" });
			if (properties) merge(this, properties);
		}
		CustomError.prototype = Object.create(Error.prototype, {
			constructor: {
				value: CustomError,
				writable: true,
				enumerable: false,
				configurable: true
			},
			name: {
				get: function get() {
					return name;
				},
				set: void 0,
				enumerable: false,
				configurable: true
			},
			toString: {
				value: function value() {
					return this.name + ": " + this.message;
				},
				writable: true,
				enumerable: false,
				configurable: true
			}
		});
		return CustomError;
	}
	util.newError = newError;
	/**
	* Constructs a new protocol error.
	* @classdesc Error subclass indicating a protocol specifc error.
	* @memberof util
	* @extends Error
	* @template T extends Message<T>
	* @constructor
	* @param {string} message Error message
	* @param {Object.<string,*>} [properties] Additional properties
	* @example
	* try {
	*     MyMessage.decode(someBuffer); // throws if required fields are missing
	* } catch (e) {
	*     if (e instanceof ProtocolError && e.instance)
	*         console.log("decoded so far: " + JSON.stringify(e.instance));
	* }
	*/
	util.ProtocolError = newError("ProtocolError");
	/**
	* So far decoded message instance.
	* @name util.ProtocolError#instance
	* @type {Message<T>}
	*/
	/**
	* A OneOf getter as returned by {@link util.oneOfGetter}.
	* @typedef OneOfGetter
	* @type {function}
	* @returns {string|undefined} Set field name, if any
	*/
	/**
	* Builds a getter for a oneof's present field name.
	* @param {string[]} fieldNames Field names
	* @returns {OneOfGetter} Unbound getter
	*/
	util.oneOfGetter = function getOneOf(fieldNames) {
		var fieldMap = {};
		for (var i = 0; i < fieldNames.length; ++i) fieldMap[fieldNames[i]] = 1;
		/**
		* @returns {string|undefined} Set field name, if any
		* @this Object
		* @ignore
		*/
		return function() {
			for (var keys = Object.keys(this), i = keys.length - 1; i > -1; --i) if (fieldMap[keys[i]] === 1 && this[keys[i]] !== void 0 && this[keys[i]] !== null) return keys[i];
		};
	};
	/**
	* A OneOf setter as returned by {@link util.oneOfSetter}.
	* @typedef OneOfSetter
	* @type {function}
	* @param {string|undefined} value Field name
	* @returns {undefined}
	*/
	/**
	* Builds a setter for a oneof's present field name.
	* @param {string[]} fieldNames Field names
	* @returns {OneOfSetter} Unbound setter
	*/
	util.oneOfSetter = function setOneOf(fieldNames) {
		/**
		* @param {string} name Field name
		* @returns {undefined}
		* @this Object
		* @ignore
		*/
		return function(name) {
			for (var i = 0; i < fieldNames.length; ++i) if (fieldNames[i] !== name) delete this[fieldNames[i]];
		};
	};
	/**
	* Default conversion options used for {@link Message#toJSON} implementations.
	*
	* These options are close to proto3's JSON mapping with the exception that internal types like Any are handled just like messages. More precisely:
	*
	* - Longs become strings
	* - Enums become string keys
	* - Bytes become base64 encoded strings
	* - (Sub-)Messages become plain objects
	* - Maps become plain objects with all string keys
	* - Repeated fields become arrays
	* - NaN and Infinity for float and double fields become strings
	*
	* @type {IConversionOptions}
	* @see https://developers.google.com/protocol-buffers/docs/proto3?hl=en#json
	*/
	util.toJSONOptions = {
		longs: String,
		enums: String,
		bytes: String,
		json: true
	};
}));
//#endregion
//#region node_modules/protobufjs/src/writer.js
var require_writer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = Writer;
	var util = require_minimal$1();
	var BufferWriter;
	var LongBits = util.LongBits;
	var base64 = util.base64;
	var utf8 = util.utf8;
	/**
	* Constructs a new writer instance.
	* @classdesc Wire format writer using `Uint8Array`.
	* @constructor
	*/
	function Writer() {
		/**
		* Write cursor into {@link Writer#buf}.
		* @type {number}
		*/
		this.pos = 0;
		/**
		* Backing buffer.
		* @type {Uint8Array}
		*/
		this.buf = this.constructor.alloc(Writer.initialBufferSize);
		/**
		* Cached DataView over {@link Writer#buf}.
		* @type {DataView|null}
		*/
		this.view = null;
		/**
		* Stack of forked length-prefix positions.
		* @type {Array<number>|null}
		*/
		this.states = null;
	}
	/**
	* Initial backing buffer size in bytes. Defaults to 128.
	* @type {number}
	*/
	Writer.initialBufferSize = 128;
	/**
	* Current write position.
	* @name Writer#len
	* @type {number}
	* @deprecated Use {@link Writer#pos} instead.
	*/
	Object.defineProperty(Writer.prototype, "len", {
		configurable: true,
		enumerable: true,
		get: function get_len() {
			return this.pos;
		}
	});
	var create = function create() {
		return util.Buffer ? function create_buffer_setup() {
			return (Writer.create = function create_buffer() {
				return new BufferWriter();
			})();
		} : function create_array() {
			return new Writer();
		};
	};
	/**
	* Creates a new writer.
	* @function
	* @returns {BufferWriter|Writer} A {@link BufferWriter} when Buffers are supported, otherwise a {@link Writer}
	*/
	Writer.create = create();
	/**
	* Allocates a buffer of the specified size.
	* @param {number} size Buffer size
	* @returns {Uint8Array} Buffer
	*/
	Writer.alloc = function alloc(size) {
		return new Uint8Array(size);
	};
	Writer.alloc = util.pool(Writer.alloc, Uint8Array.prototype.subarray);
	/**
	* Calculates the number of bytes a value occupies as a varint.
	* @param {number} value Value to size (unsigned)
	* @returns {number} Byte length (1..5)
	* @ignore
	*/
	function sizeVarint32(value) {
		return value < 128 ? 1 : value < 16384 ? 2 : value < 2097152 ? 3 : value < 268435456 ? 4 : 5;
	}
	/**
	* Ensures that at least `n` more bytes fit into the backing buffer, doubling it if not.
	* @param {number} n Number of additional bytes required
	* @returns {undefined}
	* @private
	*/
	Writer.prototype._reserve = function _reserve(n) {
		var need = this.pos + n;
		if (need > this.buf.length) {
			var size = this.buf.length << 1;
			if (size < need) size = need;
			var buf = this.constructor.alloc(size);
			buf.set(this.buf.subarray(0, this.pos), 0);
			this.buf = buf;
			this.view = null;
		}
	};
	function writeStringAscii(val, buf, pos) {
		for (var i = 0; i < val.length;) buf[pos++] = val.charCodeAt(i++);
	}
	function writeVarint32(val, buf, pos) {
		while (val > 127) {
			buf[pos++] = val & 127 | 128;
			val >>>= 7;
		}
		buf[pos] = val;
		return pos + 1;
	}
	/**
	* Writes an unsigned 32 bit value as a varint.
	* @param {number} value Value to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.uint32 = function write_uint32(value) {
		value = value >>> 0;
		this._reserve(5);
		var pos = this.pos;
		this.pos = writeVarint32(value, this.buf, pos);
		return this;
	};
	/**
	* Writes a signed 32 bit value as a varint.
	* @function
	* @param {number} value Value to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.int32 = function write_int32(value) {
		if ((value |= 0) < 0) {
			this._reserve(10);
			writeVarint64(LongBits.fromNumber(value), this.buf, this.pos);
			this.pos += 10;
			return this;
		}
		return this.uint32(value);
	};
	/**
	* Writes a 32 bit value as a varint, zig-zag encoded.
	* @param {number} value Value to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.sint32 = function write_sint32(value) {
		return this.uint32((value << 1 ^ value >> 31) >>> 0);
	};
	function writeVarint64(val, buf, pos) {
		var lo = val.lo, hi = val.hi;
		while (hi) {
			buf[pos++] = lo & 127 | 128;
			lo = (lo >>> 7 | hi << 25) >>> 0;
			hi >>>= 7;
		}
		while (lo > 127) {
			buf[pos++] = lo & 127 | 128;
			lo = lo >>> 7;
		}
		buf[pos] = lo;
		return pos + 1;
	}
	/**
	* Writes an unsigned 64 bit value as a varint.
	* @param {Long|number|string} value Value to write
	* @returns {Writer} `this`
	* @throws {TypeError} If `value` is a string and no long library is present.
	*/
	Writer.prototype.uint64 = function write_uint64(value) {
		var bits = LongBits.from(value);
		this._reserve(10);
		var pos = this.pos;
		this.pos = writeVarint64(bits, this.buf, pos);
		return this;
	};
	/**
	* Writes a signed 64 bit value as a varint.
	* @function
	* @param {Long|number|string} value Value to write
	* @returns {Writer} `this`
	* @throws {TypeError} If `value` is a string and no long library is present.
	*/
	Writer.prototype.int64 = Writer.prototype.uint64;
	/**
	* Writes a signed 64 bit value as a varint, zig-zag encoded.
	* @param {Long|number|string} value Value to write
	* @returns {Writer} `this`
	* @throws {TypeError} If `value` is a string and no long library is present.
	*/
	Writer.prototype.sint64 = function write_sint64(value) {
		var bits = LongBits.from(value).zzEncode();
		this._reserve(10);
		var pos = this.pos;
		this.pos = writeVarint64(bits, this.buf, pos);
		return this;
	};
	/**
	* Writes a boolish value as a varint.
	* @param {boolean} value Value to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.bool = function write_bool(value) {
		this._reserve(1);
		this.buf[this.pos++] = value ? 1 : 0;
		return this;
	};
	function writeFixed32(val, buf, pos) {
		buf[pos] = val & 255;
		buf[pos + 1] = val >>> 8 & 255;
		buf[pos + 2] = val >>> 16 & 255;
		buf[pos + 3] = val >>> 24;
	}
	/**
	* Writes an unsigned 32 bit value as fixed 32 bits.
	* @param {number} value Value to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.fixed32 = function write_fixed32(value) {
		this._reserve(4);
		writeFixed32(value >>> 0, this.buf, this.pos);
		this.pos += 4;
		return this;
	};
	/**
	* Writes a signed 32 bit value as fixed 32 bits.
	* @function
	* @param {number} value Value to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.sfixed32 = Writer.prototype.fixed32;
	/**
	* Writes an unsigned 64 bit value as fixed 64 bits.
	* @param {Long|number|string} value Value to write
	* @returns {Writer} `this`
	* @throws {TypeError} If `value` is a string and no long library is present.
	*/
	Writer.prototype.fixed64 = function write_fixed64(value) {
		var bits = LongBits.from(value);
		this._reserve(8);
		writeFixed32(bits.lo, this.buf, this.pos);
		writeFixed32(bits.hi, this.buf, this.pos + 4);
		this.pos += 8;
		return this;
	};
	/**
	* Writes a signed 64 bit value as fixed 64 bits.
	* @function
	* @param {Long|number|string} value Value to write
	* @returns {Writer} `this`
	* @throws {TypeError} If `value` is a string and no long library is present.
	*/
	Writer.prototype.sfixed64 = Writer.prototype.fixed64;
	/**
	* Writes a float (32 bit).
	* @function
	* @param {number} value Value to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.float = function write_float(value) {
		this._reserve(4);
		util.float.writeFloatLE(value, this.buf, this.pos);
		this.pos += 4;
		return this;
	};
	/**
	* Writes a double (64 bit float).
	* @function
	* @param {number} value Value to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.double = function write_double(value) {
		this._reserve(8);
		util.float.writeDoubleLE(value, this.buf, this.pos);
		this.pos += 8;
		return this;
	};
	/**
	* Writes a sequence of bytes.
	* @param {Uint8Array|string} value Buffer or base64 encoded string to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.bytes = function write_bytes(value) {
		var len = value.length >>> 0;
		if (!len) {
			this._reserve(1);
			this.buf[this.pos++] = 0;
			return this;
		}
		if (util.isString(value)) {
			var buf = Writer.alloc(len = base64.length(value));
			base64.decode(value, buf, 0);
			value = buf;
		}
		this.uint32(len);
		this._reserve(len);
		this.buf.set(value, this.pos);
		this.pos += len;
		return this;
	};
	/**
	* Writes raw bytes without a tag or length prefix.
	* @param {Uint8Array} value Raw bytes
	* @returns {Writer} `this`
	*/
	Writer.prototype.raw = function write_raw(value) {
		var len = value.length >>> 0;
		if (!len) return this;
		this._reserve(len);
		this.buf.set(value, this.pos);
		this.pos += len;
		return this;
	};
	/**
	* Backfills the length varint.
	* @param {number} pos Position of reserved length byte
	* @param {number} len Length of content after length varint
	* @returns {Writer} `this`
	* @private
	*/
	Writer.prototype._delim = function _delim(pos, len) {
		var n = sizeVarint32(len);
		if (n > 1) this.buf.copyWithin(pos + n, pos + 1, pos + 1 + len);
		writeVarint32(len, this.buf, pos);
		this.pos = pos + n + len;
		return this;
	};
	/**
	* Writes a string.
	* @param {string} value Value to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.string = function write_string(value) {
		var n = value.length;
		if (!n) {
			this._reserve(1);
			this.buf[this.pos++] = 0;
			return this;
		}
		if (n < 128) {
			this._reserve(n * 3 + 5);
			var lenPos = this.pos;
			return this._delim(lenPos, utf8.write(value, this.buf, lenPos + 1));
		}
		var len = utf8.length(value);
		this.uint32(len);
		this._reserve(len);
		if (len === value.length) writeStringAscii(value, this.buf, this.pos);
		else utf8.write(value, this.buf, this.pos);
		this.pos += len;
		return this;
	};
	/**
	* Writes an array of unsigned 32 bit values as a packed repeated field.
	* @param {number[]} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.uint32s = function write_uint32s(value) {
		var n = value.length;
		this._reserve(n * 5 + 5);
		var buf = this.buf, lenPos = this.pos, p = lenPos + 1;
		for (var i = 0; i < n; ++i) p = writeVarint32(value[i] >>> 0, buf, p);
		return this._delim(lenPos, p - lenPos - 1);
	};
	/**
	* Writes an array of signed 32 bit values as a packed repeated field.
	* @param {number[]} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.int32s = function write_int32s(value) {
		var n = value.length;
		this._reserve(n * 10 + 5);
		var buf = this.buf, lenPos = this.pos, pos = lenPos + 1, val;
		for (var i = 0; i < n; ++i) if ((val = value[i] | 0) < 0) pos = writeVarint64(LongBits.fromNumber(val), buf, pos);
		else pos = writeVarint32(val, buf, pos);
		return this._delim(lenPos, pos - lenPos - 1);
	};
	/**
	* Writes an array of 32 bit values as packed, zig-zag encoded varints.
	* @param {number[]} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.sint32s = function write_sint32s(value) {
		var n = value.length;
		this._reserve(n * 5 + 5);
		var buf = this.buf, lenPos = this.pos, pos = lenPos + 1;
		for (var i = 0; i < n; ++i) pos = writeVarint32((value[i] << 1 ^ value[i] >> 31) >>> 0, buf, pos);
		return this._delim(lenPos, pos - lenPos - 1);
	};
	/**
	* Writes an array of unsigned 64 bit values as a packed repeated field.
	* @param {Array.<Long|number|string>} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.uint64s = function write_uint64s(value) {
		var n = value.length;
		this._reserve(n * 10 + 5);
		var buf = this.buf, lenPos = this.pos, pos = lenPos + 1;
		for (var i = 0; i < n; ++i) pos = writeVarint64(LongBits.from(value[i]), buf, pos);
		return this._delim(lenPos, pos - lenPos - 1);
	};
	/**
	* Writes an array of signed 64 bit values as a packed repeated field.
	* @function
	* @param {Array.<Long|number|string>} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.int64s = Writer.prototype.uint64s;
	/**
	* Writes an array of 64 bit values as packed, zig-zag encoded varints.
	* @param {Array.<Long|number|string>} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.sint64s = function write_sint64s(value) {
		var n = value.length;
		this._reserve(n * 10 + 5);
		var buf = this.buf, lenPos = this.pos, pos = lenPos + 1;
		for (var i = 0; i < n; ++i) pos = writeVarint64(LongBits.from(value[i]).zzEncode(), buf, pos);
		return this._delim(lenPos, pos - lenPos - 1);
	};
	/**
	* Writes an array of boolish values as a packed repeated field.
	* @param {boolean[]} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.bools = function write_bools(value) {
		var n = value.length;
		this.uint32(n);
		this._reserve(n);
		var buf = this.buf, p = this.pos;
		for (var i = 0; i < n; ++i) buf[p++] = value[i] ? 1 : 0;
		this.pos += n;
		return this;
	};
	var VIEW_THRESHOLD_FLOAT = 16;
	var VIEW_THRESHOLD_INT = 128;
	function getLazyView(writer, count, threshold) {
		var view = writer.view;
		if (view || count < threshold) return view;
		var buf = writer.buf;
		return writer.view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
	}
	/**
	* Writes an array of unsigned 32 bit values as packed, fixed 32 bits.
	* @param {number[]} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.fixed32s = function write_fixed32s(value) {
		var n = value.length, bytes = n * 4;
		this.uint32(bytes);
		this._reserve(bytes);
		var p = this.pos, i, dv = getLazyView(this, n, VIEW_THRESHOLD_INT);
		if (dv) for (i = 0; i < n; ++i) {
			dv.setUint32(p, value[i] >>> 0, true);
			p += 4;
		}
		else {
			var buf = this.buf;
			for (i = 0; i < n; ++i) {
				writeFixed32(value[i] >>> 0, buf, p);
				p += 4;
			}
		}
		this.pos += bytes;
		return this;
	};
	/**
	* Writes an array of signed 32 bit values as packed, fixed 32 bits.
	* @function
	* @param {number[]} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.sfixed32s = Writer.prototype.fixed32s;
	/**
	* Writes an array of unsigned 64 bit values as packed, fixed 64 bits.
	* @param {Array.<Long|number|string>} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.fixed64s = function write_fixed64s(value) {
		var n = value.length, bytes = n * 8;
		this.uint32(bytes);
		this._reserve(bytes);
		var p = this.pos, i, bits, dv = getLazyView(this, n, VIEW_THRESHOLD_INT);
		if (dv) for (i = 0; i < n; ++i) {
			bits = LongBits.from(value[i]);
			dv.setUint32(p, bits.lo, true);
			dv.setUint32(p + 4, bits.hi, true);
			p += 8;
		}
		else {
			var buf = this.buf;
			for (i = 0; i < n; ++i) {
				bits = LongBits.from(value[i]);
				writeFixed32(bits.lo, buf, p);
				writeFixed32(bits.hi, buf, p + 4);
				p += 8;
			}
		}
		this.pos += bytes;
		return this;
	};
	/**
	* Writes an array of signed 64 bit values as packed, fixed 64 bits.
	* @function
	* @param {Array.<Long|number|string>} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.sfixed64s = Writer.prototype.fixed64s;
	/**
	* Writes an array of floats (32 bit) as a packed repeated field.
	* @param {number[]} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.floats = function write_floats(value) {
		var n = value.length, bytes = n * 4;
		this.uint32(bytes);
		this._reserve(bytes);
		var p = this.pos, i, dv = getLazyView(this, n, VIEW_THRESHOLD_FLOAT);
		if (dv) for (i = 0; i < n; ++i) {
			dv.setFloat32(p, value[i], true);
			p += 4;
		}
		else {
			var buf = this.buf;
			for (i = 0; i < n; ++i) {
				util.float.writeFloatLE(value[i], buf, p);
				p += 4;
			}
		}
		this.pos += bytes;
		return this;
	};
	/**
	* Writes an array of doubles (64 bit float) as a packed repeated field.
	* @param {number[]} value Values to write
	* @returns {Writer} `this`
	*/
	Writer.prototype.doubles = function write_doubles(value) {
		var n = value.length, bytes = n * 8;
		this.uint32(bytes);
		this._reserve(bytes);
		var p = this.pos, i, dv = getLazyView(this, n, VIEW_THRESHOLD_FLOAT);
		if (dv) for (i = 0; i < n; ++i) {
			dv.setFloat64(p, value[i], true);
			p += 8;
		}
		else {
			var buf = this.buf;
			for (i = 0; i < n; ++i) {
				util.float.writeDoubleLE(value[i], buf, p);
				p += 8;
			}
		}
		this.pos += bytes;
		return this;
	};
	/**
	* Forks this writer's state by pushing it to a stack.
	* @returns {Writer} `this`
	*/
	Writer.prototype.fork = function fork() {
		this._reserve(1);
		(this.states || (this.states = [])).push(this.pos);
		this.pos += 1;
		return this;
	};
	/**
	* Resets this instance to the last state.
	* @returns {Writer} `this`
	*/
	Writer.prototype.reset = function reset() {
		var states = this.states;
		if (states && states.length) this.pos = states.pop();
		else this.pos = 0;
		return this;
	};
	/**
	* Resets to the last state and prepends the fork state's current write length as a varint.
	* @returns {Writer} `this`
	*/
	Writer.prototype.ldelim = function ldelim() {
		var states = this.states, len, vlen;
		if (states && states.length) {
			var lenPos = states.pop();
			len = this.pos - lenPos - 1;
			vlen = sizeVarint32(len);
			if (vlen > 1) {
				this._reserve(vlen - 1);
				this.buf.copyWithin(lenPos + vlen, lenPos + 1, lenPos + 1 + len);
				this.pos += vlen - 1;
				writeVarint32(len, this.buf, lenPos);
			} else this.buf[lenPos] = len;
		} else {
			len = this.pos;
			vlen = sizeVarint32(len);
			this._reserve(vlen);
			this.buf.copyWithin(vlen, 0, len);
			writeVarint32(len, this.buf, 0);
			this.pos += vlen;
		}
		return this;
	};
	/**
	* Finishes the write operation.
	* Returns a buffer sized to the written data by default.
	* @param {boolean} [shared=false] Whether to return a shared view instead of a unique copy
	* @returns {Uint8Array} Finished buffer
	*/
	Writer.prototype.finish = function finish(shared) {
		if (shared) return this.buf.subarray(0, this.pos);
		var buf = this.constructor.alloc(this.pos);
		buf.set(this.buf.subarray(0, this.pos), 0);
		return buf;
	};
	/**
	* Finishes the write operation, writing into the provided buffer.
	* The caller must ensure that `buf` has enough space starting at `offset`
	* to hold {@link Writer#pos} bytes.
	* @param {T} buf Target buffer
	* @param {number} [offset=0] Offset to start writing at
	* @returns {T} The provided buffer
	* @template T extends Uint8Array
	*/
	Writer.prototype.finishInto = function finishInto(buf, offset) {
		if (offset === void 0) offset = 0;
		buf.set(this.buf.subarray(0, this.pos), offset);
		return buf;
	};
	Writer._configure = function(BufferWriter_) {
		BufferWriter = BufferWriter_;
		Writer.create = create();
		BufferWriter._configure();
	};
}));
//#endregion
//#region node_modules/protobufjs/src/writer_buffer.js
var require_writer_buffer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = BufferWriter;
	var Writer = require_writer();
	BufferWriter.prototype = Object.create(Writer.prototype, { constructor: {
		value: BufferWriter,
		writable: true,
		enumerable: false,
		configurable: true
	} });
	var util = require_minimal$1();
	/**
	* Constructs a new buffer writer instance.
	* @classdesc Wire format writer using node buffers.
	* @extends Writer
	* @constructor
	*/
	function BufferWriter() {
		Writer.call(this);
	}
	var writeStringBuffer;
	BufferWriter._configure = function() {
		/**
		* Allocates a buffer of the specified size.
		* @function
		* @param {number} size Buffer size
		* @returns {Buffer} Buffer
		*/
		BufferWriter.alloc = util.Buffer && util.Buffer.allocUnsafe;
		writeStringBuffer = util.Buffer && util.Buffer.prototype.utf8Write ? function writeStringBuffer_utf8Write(val, buf, pos) {
			return buf.utf8Write(val, pos);
		} : function writeStringBuffer_write(val, buf, pos) {
			return buf.write(val, pos);
		};
	};
	/**
	* @override
	*/
	BufferWriter.prototype.bytes = function write_bytes_buffer(value) {
		if (util.isString(value)) value = util.Buffer.from(value, "base64");
		var len = value.length >>> 0;
		this.uint32(len);
		if (len) {
			this._reserve(len);
			this.buf.set(value, this.pos);
			this.pos += len;
		}
		return this;
	};
	/**
	* @override
	*/
	BufferWriter.prototype.string = function write_string_buffer(value) {
		var n = value.length;
		if (!n) {
			this._reserve(1);
			this.buf[this.pos++] = 0;
			return this;
		}
		if (n < 128) {
			this._reserve(n * 3 + 5);
			var pos = this.pos, buf = this.buf;
			return this._delim(pos, n < 40 ? util.utf8.write(value, buf, pos + 1) : writeStringBuffer(value, buf, pos + 1));
		}
		var len = util.Buffer.byteLength(value);
		this.uint32(len);
		this._reserve(len);
		writeStringBuffer(value, this.buf, this.pos);
		this.pos += len;
		return this;
	};
	/**
	* Finishes the write operation.
	* @name BufferWriter#finish
	* @function
	* @returns {Buffer} Finished buffer
	*/
	BufferWriter._configure();
}));
//#endregion
//#region node_modules/protobufjs/src/reader.js
var require_reader = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = Reader;
	var util = require_minimal$1();
	var BufferReader;
	var LongBits = util.LongBits;
	var utf8 = util.utf8;
	/* istanbul ignore next */
	function indexOutOfRange(reader, writeLength) {
		return RangeError("index out of range: " + reader.pos + " + " + (writeLength || 1) + " > " + reader.len);
	}
	/**
	* Constructs a new reader instance using the specified buffer.
	* @classdesc Wire format reader using `Uint8Array`.
	* @constructor
	* @param {Uint8Array} buffer Buffer to read from
	*/
	function Reader(buffer) {
		/**
		* Read buffer.
		* @type {Uint8Array}
		*/
		this.buf = buffer;
		/**
		* Read buffer position.
		* @type {number}
		*/
		this.pos = 0;
		/**
		* Read buffer length.
		* @type {number}
		*/
		this.len = buffer.length;
		/**
		* Cached DataView for packed reads.
		* @type {DataView|null}
		*/
		this.view = null;
		/**
		* Whether to discard unknown fields while decoding.
		* @type {boolean}
		*/
		this.discardUnknown = Reader.discardUnknown;
	}
	function create_array(buffer) {
		if (Array.isArray(buffer)) buffer = new Uint8Array(buffer);
		if (buffer instanceof Uint8Array) return new Reader(buffer);
		throw Error("illegal buffer");
	}
	var create = function create() {
		return util.Buffer ? function create_buffer_setup(buffer) {
			return (Reader.create = function create_buffer(buffer) {
				return util.Buffer.isBuffer(buffer) ? new BufferReader(buffer) : create_array(buffer);
			})(buffer);
		} : create_array;
	};
	/**
	* Creates a new reader using the specified buffer.
	* @function
	* @param {Uint8Array|Buffer} buffer Buffer to read from
	* @returns {Reader|BufferReader} A {@link BufferReader} if `buffer` is a Buffer, otherwise a {@link Reader}
	* @throws {Error} If `buffer` is not a valid buffer
	*/
	Reader.create = create();
	/**
	* Returns raw bytes from the backing buffer without advancing the reader.
	* @param {number} start Start offset
	* @param {number} end End offset
	* @returns {Uint8Array} Raw bytes
	*/
	Reader.prototype.raw = function read_raw(start, end) {
		return this.buf.subarray(start, end);
	};
	function readVarint32NearEnd(reader) {
		var value = 0;
		for (var i = 0; i < 4; ++i) {
			if (reader.pos >= reader.len) throw indexOutOfRange(reader);
			var b = reader.buf[reader.pos++];
			value = (value | (b & 127) << i * 7) >>> 0;
			if (b < 128) return value;
		}
		throw indexOutOfRange(reader);
	}
	/**
	* Reads a varint as an unsigned 32 bit value.
	* @function
	* @returns {number} Value read
	*/
	Reader.prototype.uint32 = function read_uint32() {
		if (this.len - this.pos < 5) {
			if (this.pos >= this.len) throw indexOutOfRange(this);
			if (this.buf[this.pos] >= 128) return readVarint32NearEnd(this);
		}
		var buf = this.buf, pos = this.pos, value = (buf[pos] & 127) >>> 0;
		if (buf[pos++] < 128) {
			this.pos = pos;
			return value;
		}
		value = (value | (buf[pos] & 127) << 7) >>> 0;
		if (buf[pos++] < 128) {
			this.pos = pos;
			return value;
		}
		value = (value | (buf[pos] & 127) << 14) >>> 0;
		if (buf[pos++] < 128) {
			this.pos = pos;
			return value;
		}
		value = (value | (buf[pos] & 127) << 21) >>> 0;
		if (buf[pos++] < 128) {
			this.pos = pos;
			return value;
		}
		value = (value | (buf[pos] & 15) << 28) >>> 0;
		if (buf[pos++] < 128) {
			this.pos = pos;
			return value;
		}
		for (var i = 0; i < 5; ++i) {
			/* istanbul ignore if */
			if (pos >= this.len) {
				this.pos = pos;
				throw indexOutOfRange(this);
			}
			if (buf[pos++] < 128) {
				this.pos = pos;
				return value;
			}
		}
		/* istanbul ignore next */
		this.pos = pos;
		throw Error("invalid varint encoding");
	};
	/**
	* Reads a field tag.
	* @function
	* @returns {number} Tag read
	*/
	Reader.prototype.tag = function read_tag() {
		if (this.len - this.pos < 5) {
			if (this.pos >= this.len) throw indexOutOfRange(this);
			if (this.buf[this.pos] >= 128) return readVarint32NearEnd(this);
		}
		var buf = this.buf, pos = this.pos, value = (buf[pos] & 127) >>> 0;
		if (buf[pos++] < 128) {
			this.pos = pos;
			return value;
		}
		value = (value | (buf[pos] & 127) << 7) >>> 0;
		if (buf[pos++] < 128) {
			this.pos = pos;
			return value;
		}
		value = (value | (buf[pos] & 127) << 14) >>> 0;
		if (buf[pos++] < 128) {
			this.pos = pos;
			return value;
		}
		value = (value | (buf[pos] & 127) << 21) >>> 0;
		if (buf[pos++] < 128) {
			this.pos = pos;
			return value;
		}
		value = (value | (buf[pos] & 15) << 28) >>> 0;
		if (buf[pos] < 128 && (buf[pos] & 112) === 0) {
			this.pos = pos + 1;
			return value;
		}
		this.pos = pos + 1;
		throw Error("invalid tag encoding");
	};
	/**
	* Reads a varint as a signed 32 bit value.
	* @returns {number} Value read
	*/
	Reader.prototype.int32 = function read_int32() {
		return this.uint32() | 0;
	};
	/**
	* Reads a zig-zag encoded varint as a signed 32 bit value.
	* @returns {number} Value read
	*/
	Reader.prototype.sint32 = function read_sint32() {
		var value = this.uint32();
		return value >>> 1 ^ -(value & 1) | 0;
	};
	function readLongVarint() {
		var bits = new LongBits(0, 0);
		var i = 0;
		if (this.len - this.pos > 4) {
			for (; i < 4; ++i) {
				bits.lo = (bits.lo | (this.buf[this.pos] & 127) << i * 7) >>> 0;
				if (this.buf[this.pos++] < 128) return bits;
			}
			bits.lo = (bits.lo | (this.buf[this.pos] & 127) << 28) >>> 0;
			bits.hi = (bits.hi | (this.buf[this.pos] & 127) >> 4) >>> 0;
			if (this.buf[this.pos++] < 128) return bits;
			i = 0;
		} else {
			for (; i < 4; ++i) {
				/* istanbul ignore if */
				if (this.pos >= this.len) throw indexOutOfRange(this);
				bits.lo = (bits.lo | (this.buf[this.pos] & 127) << i * 7) >>> 0;
				if (this.buf[this.pos++] < 128) return bits;
			}
			throw indexOutOfRange(this);
		}
		if (this.len - this.pos > 4) for (; i < 5; ++i) {
			bits.hi = (bits.hi | (this.buf[this.pos] & 127) << i * 7 + 3) >>> 0;
			if (this.buf[this.pos++] < 128) return bits;
		}
		else for (; i < 5; ++i) {
			/* istanbul ignore if */
			if (this.pos >= this.len) throw indexOutOfRange(this);
			bits.hi = (bits.hi | (this.buf[this.pos] & 127) << i * 7 + 3) >>> 0;
			if (this.buf[this.pos++] < 128) return bits;
		}
		/* istanbul ignore next */
		throw Error("invalid varint encoding");
	}
	/**
	* Reads a varint as a signed 64 bit value.
	* @name Reader#int64
	* @function
	* @returns {Long} Value read
	*/
	/**
	* Reads a varint as an unsigned 64 bit value.
	* @name Reader#uint64
	* @function
	* @returns {Long} Value read
	*/
	/**
	* Reads a zig-zag encoded varint as a signed 64 bit value.
	* @name Reader#sint64
	* @function
	* @returns {Long} Value read
	*/
	/**
	* Reads a varint as a boolean.
	* @returns {boolean} Value read
	*/
	Reader.prototype.bool = function read_bool() {
		var value = false, b;
		for (var i = 0; i < 10; ++i) {
			/* istanbul ignore if */
			if (this.pos >= this.len) throw indexOutOfRange(this);
			b = this.buf[this.pos++];
			if (b & 127) value = true;
			if (b < 128) return value;
		}
		/* istanbul ignore next */
		throw Error("invalid varint encoding");
	};
	function readFixed32_end(buf, end) {
		return (buf[end - 4] | buf[end - 3] << 8 | buf[end - 2] << 16 | buf[end - 1] << 24) >>> 0;
	}
	/**
	* Reads fixed 32 bits as an unsigned 32 bit integer.
	* @returns {number} Value read
	*/
	Reader.prototype.fixed32 = function read_fixed32() {
		/* istanbul ignore if */
		if (this.pos + 4 > this.len) throw indexOutOfRange(this, 4);
		return readFixed32_end(this.buf, this.pos += 4);
	};
	/**
	* Reads fixed 32 bits as a signed 32 bit integer.
	* @returns {number} Value read
	*/
	Reader.prototype.sfixed32 = function read_sfixed32() {
		/* istanbul ignore if */
		if (this.pos + 4 > this.len) throw indexOutOfRange(this, 4);
		return readFixed32_end(this.buf, this.pos += 4) | 0;
	};
	function readFixed64() {
		/* istanbul ignore if */
		if (this.pos + 8 > this.len) throw indexOutOfRange(this, 8);
		return new LongBits(readFixed32_end(this.buf, this.pos += 4), readFixed32_end(this.buf, this.pos += 4));
	}
	/**
	* Reads fixed 64 bits.
	* @name Reader#fixed64
	* @function
	* @returns {Long} Value read
	*/
	/**
	* Reads zig-zag encoded fixed 64 bits.
	* @name Reader#sfixed64
	* @function
	* @returns {Long} Value read
	*/
	/**
	* Reads a float (32 bit) as a number.
	* @function
	* @returns {number} Value read
	*/
	Reader.prototype.float = function read_float() {
		/* istanbul ignore if */
		if (this.pos + 4 > this.len) throw indexOutOfRange(this, 4);
		var value = util.float.readFloatLE(this.buf, this.pos);
		this.pos += 4;
		return value;
	};
	/**
	* Reads a double (64 bit float) as a number.
	* @function
	* @returns {number} Value read
	*/
	Reader.prototype.double = function read_double() {
		/* istanbul ignore if */
		if (this.pos + 8 > this.len) throw indexOutOfRange(this, 4);
		var value = util.float.readDoubleLE(this.buf, this.pos);
		this.pos += 8;
		return value;
	};
	/**
	* Reads a packed repeated field of unsigned 32 bit varints.
	* @param {number[]} [array] Array to read into; a new one is created if omitted
	* @returns {number[]} Array read into
	*/
	Reader.prototype.uint32s = function read_uint32s(array) {
		if (array === void 0) array = [];
		var end = this.uint32() + this.pos, len = this.len, buf = this.buf, pos = this.pos, value;
		if (end > len) throw indexOutOfRange(this, end - this.pos);
		this.len = end;
		while (pos < end) {
			value = buf[pos++];
			if (value < 128) array.push(value);
			else {
				this.pos = pos - 1;
				array.push(this.uint32());
				pos = this.pos;
			}
		}
		this.pos = pos;
		if (pos !== end) throw RangeError("index out of range");
		this.len = len;
		return array;
	};
	/**
	* Reads a packed repeated field of signed 32 bit varints.
	* @param {number[]} [array] Array to read into; a new one is created if omitted
	* @returns {number[]} Array read into
	*/
	Reader.prototype.int32s = function read_int32s(array) {
		if (array === void 0) array = [];
		var end = this.uint32() + this.pos, len = this.len, buf = this.buf, pos = this.pos, value;
		if (end > len) throw indexOutOfRange(this, end - this.pos);
		this.len = end;
		while (pos < end) {
			value = buf[pos++];
			if (value < 128) array.push(value);
			else {
				this.pos = pos - 1;
				array.push(this.int32());
				pos = this.pos;
			}
		}
		this.pos = pos;
		if (pos !== end) throw RangeError("index out of range");
		this.len = len;
		return array;
	};
	/**
	* Reads a packed repeated field of zig-zag encoded signed 32 bit varints.
	* @param {number[]} [array] Array to read into; a new one is created if omitted
	* @returns {number[]} Array read into
	*/
	Reader.prototype.sint32s = function read_sint32s(array) {
		if (array === void 0) array = [];
		var end = this.uint32() + this.pos, len = this.len;
		if (end > len) throw indexOutOfRange(this, end - this.pos);
		this.len = end;
		while (this.pos < end) array.push(this.sint32());
		if (this.pos !== end) throw RangeError("index out of range");
		this.len = len;
		return array;
	};
	/**
	* Reads a packed repeated field of booleans.
	* @param {boolean[]} [array] Array to read into; a new one is created if omitted
	* @returns {boolean[]} Array read into
	*/
	Reader.prototype.bools = function read_bools(array) {
		if (array === void 0) array = [];
		var end = this.uint32() + this.pos, len = this.len, buf = this.buf, pos = this.pos, value;
		if (end > len) throw indexOutOfRange(this, end - this.pos);
		this.len = end;
		while (pos < end) {
			value = buf[pos++];
			if (value < 128) array.push(value !== 0);
			else {
				this.pos = pos - 1;
				array.push(this.bool());
				pos = this.pos;
			}
		}
		this.pos = pos;
		if (pos !== end) throw RangeError("index out of range");
		this.len = len;
		return array;
	};
	var VIEW_THRESHOLD_FLOAT = 8;
	var VIEW_THRESHOLD_INT = 128;
	function getLazyView(reader, count, threshold) {
		var view = reader.view;
		if (view || count < threshold) return view;
		var buf = reader.buf;
		return reader.view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
	}
	/**
	* Reads a packed repeated field of unsigned 32 bit fixed values.
	* @param {number[]} [array] Array to read into; a new one is created if omitted
	* @returns {number[]} Array read into
	*/
	Reader.prototype.fixed32s = function read_fixed32s(array) {
		if (array === void 0) array = [];
		var len = this.uint32(), end = this.pos + len;
		/* istanbul ignore if */
		if (end > this.len) throw indexOutOfRange(this, len);
		var count = len >>> 2, i = array.length, pos = this.pos;
		array.length = i + count;
		var dv = getLazyView(this, count, VIEW_THRESHOLD_INT);
		if (dv) for (var k = 0; k < count; ++k, pos += 4) array[i++] = dv.getUint32(pos, true);
		else {
			var buf = this.buf;
			for (var j = 0; j < count; ++j, pos += 4) array[i++] = readFixed32_end(buf, pos + 4);
		}
		this.pos = pos;
		if (pos !== end) throw indexOutOfRange(this, 4);
		return array;
	};
	/**
	* Reads a packed repeated field of signed 32 bit fixed values.
	* @param {number[]} [array] Array to read into; a new one is created if omitted
	* @returns {number[]} Array read into
	*/
	Reader.prototype.sfixed32s = function read_sfixed32s(array) {
		if (array === void 0) array = [];
		var len = this.uint32(), end = this.pos + len;
		/* istanbul ignore if */
		if (end > this.len) throw indexOutOfRange(this, len);
		var count = len >>> 2, i = array.length, pos = this.pos;
		array.length = i + count;
		var dv = getLazyView(this, count, VIEW_THRESHOLD_INT);
		if (dv) for (var k = 0; k < count; ++k, pos += 4) array[i++] = dv.getInt32(pos, true);
		else {
			var buf = this.buf;
			for (var j = 0; j < count; ++j, pos += 4) array[i++] = readFixed32_end(buf, pos + 4) | 0;
		}
		this.pos = pos;
		if (pos !== end) throw indexOutOfRange(this, 4);
		return array;
	};
	/**
	* Reads a packed repeated field of floats (32 bit).
	* @param {number[]} [array] Array to read into; a new one is created if omitted
	* @returns {number[]} Array read into
	*/
	Reader.prototype.floats = function read_floats(array) {
		if (array === void 0) array = [];
		var len = this.uint32(), end = this.pos + len;
		/* istanbul ignore if */
		if (end > this.len) throw indexOutOfRange(this, len);
		var count = len >>> 2, i = array.length, pos = this.pos;
		array.length = i + count;
		var dv = getLazyView(this, count, VIEW_THRESHOLD_FLOAT);
		if (dv) for (var k = 0; k < count; ++k, pos += 4) array[i++] = dv.getFloat32(pos, true);
		else {
			var buf = this.buf;
			for (var j = 0; j < count; ++j, pos += 4) array[i++] = util.float.readFloatLE(buf, pos);
		}
		this.pos = pos;
		if (pos !== end) throw indexOutOfRange(this, 4);
		return array;
	};
	/**
	* Reads a packed repeated field of doubles (64 bit float).
	* @param {number[]} [array] Array to read into; a new one is created if omitted
	* @returns {number[]} Array read into
	*/
	Reader.prototype.doubles = function read_doubles(array) {
		if (array === void 0) array = [];
		var len = this.uint32(), end = this.pos + len;
		/* istanbul ignore if */
		if (end > this.len) throw indexOutOfRange(this, len);
		var count = len >>> 3, i = array.length, pos = this.pos;
		array.length = i + count;
		var dv = getLazyView(this, count, VIEW_THRESHOLD_FLOAT);
		if (dv) for (var k = 0; k < count; ++k, pos += 8) array[i++] = dv.getFloat64(pos, true);
		else {
			var buf = this.buf;
			for (var j = 0; j < count; ++j, pos += 8) array[i++] = util.float.readDoubleLE(buf, pos);
		}
		this.pos = pos;
		if (pos !== end) throw indexOutOfRange(this, 8);
		return array;
	};
	/**
	* Reads a packed repeated field of unsigned 64 bit varints.
	* @param {Array.<Long|number>} [array] Array to read into; a new one is created if omitted
	* @returns {Array.<Long|number>} Array read into
	*/
	Reader.prototype.uint64s = function read_uint64s(array) {
		if (array === void 0) array = [];
		var end = this.uint32() + this.pos, len = this.len;
		if (end > len) throw indexOutOfRange(this, end - this.pos);
		this.len = end;
		while (this.pos < end) array.push(this.uint64());
		if (this.pos !== end) throw RangeError("index out of range");
		this.len = len;
		return array;
	};
	/**
	* Reads a packed repeated field of signed 64 bit varints.
	* @param {Array.<Long|number>} [array] Array to read into; a new one is created if omitted
	* @returns {Array.<Long|number>} Array read into
	*/
	Reader.prototype.int64s = function read_int64s(array) {
		if (array === void 0) array = [];
		var end = this.uint32() + this.pos, len = this.len;
		if (end > len) throw indexOutOfRange(this, end - this.pos);
		this.len = end;
		while (this.pos < end) array.push(this.int64());
		if (this.pos !== end) throw RangeError("index out of range");
		this.len = len;
		return array;
	};
	/**
	* Reads a packed repeated field of zig-zag encoded signed 64 bit varints.
	* @param {Array.<Long|number>} [array] Array to read into; a new one is created if omitted
	* @returns {Array.<Long|number>} Array read into
	*/
	Reader.prototype.sint64s = function read_sint64s(array) {
		if (array === void 0) array = [];
		var end = this.uint32() + this.pos, len = this.len;
		if (end > len) throw indexOutOfRange(this, end - this.pos);
		this.len = end;
		while (this.pos < end) array.push(this.sint64());
		if (this.pos !== end) throw RangeError("index out of range");
		this.len = len;
		return array;
	};
	/**
	* Reads a packed repeated field of unsigned 64 bit fixed values.
	* @param {Array.<Long|number>} [array] Array to read into; a new one is created if omitted
	* @returns {Array.<Long|number>} Array read into
	*/
	Reader.prototype.fixed64s = function read_fixed64s(array) {
		if (array === void 0) array = [];
		var len = this.uint32(), end = this.pos + len, i = array.length;
		/* istanbul ignore if */
		if (end > this.len) throw indexOutOfRange(this, len);
		var count = len >>> 3;
		array.length = i + count;
		for (var j = 0; j < count; ++j) array[i++] = this.fixed64();
		if (this.pos !== end) throw indexOutOfRange(this, 8);
		return array;
	};
	/**
	* Reads a packed repeated field of signed 64 bit fixed values.
	* @param {Array.<Long|number>} [array] Array to read into; a new one is created if omitted
	* @returns {Array.<Long|number>} Array read into
	*/
	Reader.prototype.sfixed64s = function read_sfixed64s(array) {
		if (array === void 0) array = [];
		var len = this.uint32(), end = this.pos + len, i = array.length;
		/* istanbul ignore if */
		if (end > this.len) throw indexOutOfRange(this, len);
		var count = len >>> 3;
		array.length = i + count;
		for (var j = 0; j < count; ++j) array[i++] = this.sfixed64();
		if (this.pos !== end) throw indexOutOfRange(this, 8);
		return array;
	};
	/**
	* Reads a sequence of bytes preceeded by its length as a varint.
	* @returns {Uint8Array} Value read
	*/
	Reader.prototype.bytes = function read_bytes() {
		var length = this.uint32(), start = this.pos, end = this.pos + length;
		/* istanbul ignore if */
		if (end > this.len) throw indexOutOfRange(this, length);
		this.pos = end;
		return this.raw(start, end);
	};
	/**
	* Reads a string preceeded by its byte length as a varint.
	* @returns {string} Value read
	*/
	Reader.prototype.string = function read_string() {
		var length = this.uint32(), start = this.pos, end = this.pos + length;
		/* istanbul ignore if */
		if (end > this.len) throw indexOutOfRange(this, length);
		this.pos = end;
		return utf8.read(this.buf, start, end);
	};
	/**
	* Reads a string preceeded by its byte length as a varint, rejecting invalid UTF8.
	* @returns {string} Value read
	*/
	Reader.prototype.stringVerify = function read_string_verify() {
		var length = this.uint32(), start = this.pos, end = this.pos + length;
		/* istanbul ignore if */
		if (end > this.len) throw indexOutOfRange(this, length);
		this.pos = end;
		return utf8.readStrict(this.buf, start, end);
	};
	/**
	* Skips the specified number of bytes if specified, otherwise skips a varint.
	* @param {number} [length] Length if known, otherwise a varint is assumed
	* @returns {Reader} `this`
	*/
	Reader.prototype.skip = function skip(length) {
		if (typeof length === "number") {
			/* istanbul ignore if */
			if (this.pos + length > this.len) throw indexOutOfRange(this, length);
			this.pos += length;
		} else do
			/* istanbul ignore if */
			if (this.pos >= this.len) throw indexOutOfRange(this);
		while (this.buf[this.pos++] & 128);
		return this;
	};
	/**
	* Recursion limit.
	* @type {number}
	*/
	Reader.recursionLimit = util.recursionLimit;
	/**
	* Whether readers discard unknown fields while decoding.
	* @type {boolean}
	*/
	Reader.discardUnknown = true;
	/**
	* Skips the next element of the specified wire type.
	* @param {number} wireType Wire type received
	* @param {number} [depth] Depth of recursion to control nested calls; 0 if omitted
	* @param {number} [fieldNumber] Field number for validating group end tags
	* @returns {Reader} `this`
	*/
	Reader.prototype.skipType = function(wireType, depth, fieldNumber) {
		if (depth === void 0) depth = 0;
		if (depth > Reader.recursionLimit) throw Error("max depth exceeded");
		if (fieldNumber === 0) throw Error("illegal tag: field number 0");
		switch (wireType) {
			case 0:
				this.skip();
				break;
			case 1:
				this.skip(8);
				break;
			case 2:
				this.skip(this.uint32());
				break;
			case 3:
				while (true) {
					var tag = this.tag();
					var nestedField = tag >>> 3;
					wireType = tag & 7;
					if (!nestedField) throw Error("illegal tag: field number 0");
					if (wireType === 4) {
						if (fieldNumber !== void 0 && nestedField !== fieldNumber) throw Error("invalid end group tag");
						break;
					}
					this.skipType(wireType, depth + 1, nestedField);
				}
				break;
			case 5:
				this.skip(4);
				break;
			/* istanbul ignore next */
			default: throw Error("invalid wire type " + wireType + " at offset " + this.pos);
		}
		return this;
	};
	Reader._configure = function(BufferReader_) {
		BufferReader = BufferReader_;
		Reader.create = create();
		BufferReader._configure();
		var fn = util.Long ? "toLong" : /* istanbul ignore next */ "toNumber";
		util.merge(Reader.prototype, {
			int64: function read_int64() {
				return readLongVarint.call(this)[fn](false);
			},
			uint64: function read_uint64() {
				return readLongVarint.call(this)[fn](true);
			},
			sint64: function read_sint64() {
				return readLongVarint.call(this).zzDecode()[fn](false);
			},
			fixed64: function read_fixed64() {
				return readFixed64.call(this)[fn](true);
			},
			sfixed64: function read_sfixed64() {
				return readFixed64.call(this)[fn](false);
			}
		});
	};
}));
//#endregion
//#region node_modules/protobufjs/src/reader_buffer.js
var require_reader_buffer = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = BufferReader;
	var Reader = require_reader();
	BufferReader.prototype = Object.create(Reader.prototype, { constructor: {
		value: BufferReader,
		writable: true,
		enumerable: false,
		configurable: true
	} });
	var util = require_minimal$1();
	/**
	* Constructs a new buffer reader instance.
	* @classdesc Wire format reader using node buffers.
	* @extends Reader
	* @constructor
	* @param {Buffer} buffer Buffer to read from
	*/
	function BufferReader(buffer) {
		Reader.call(this, buffer);
		/**
		* Read buffer.
		* @name BufferReader#buf
		* @type {Buffer}
		*/
	}
	BufferReader._configure = function() {
		/* istanbul ignore else */
		if (util.Buffer) BufferReader.prototype._slice = util.Buffer.prototype.slice;
	};
	/**
	* Returns raw bytes from the backing buffer without advancing the reader.
	* @name BufferReader#raw
	* @function
	* @param {number} start Start offset
	* @param {number} end End offset
	* @returns {Buffer} Raw bytes
	*/
	BufferReader.prototype.raw = function read_raw_buffer(start, end) {
		return this._slice.call(this.buf, start, end);
	};
	/**
	* @override
	*/
	BufferReader.prototype.string = function read_string_buffer() {
		var len = this.uint32(), start = this.pos, end = this.pos + len;
		/* istanbul ignore if */
		if (end > this.len) throw RangeError("index out of range: " + this.pos + " + " + len + " > " + this.len);
		this.pos = end;
		return this.buf.utf8Slice ? this.buf.utf8Slice(start, end) : this.buf.toString("utf-8", start, end);
	};
	/**
	* Reads a sequence of bytes preceeded by its length as a varint.
	* @name BufferReader#bytes
	* @function
	* @returns {Buffer} Value read
	*/
	BufferReader._configure();
}));
//#endregion
//#region node_modules/protobufjs/src/rpc/service.js
var require_service = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = Service;
	var util = require_minimal$1();
	Service.prototype = Object.create(util.EventEmitter.prototype, { constructor: {
		value: Service,
		writable: true,
		enumerable: false,
		configurable: true
	} });
	/**
	* A service method callback as used by {@link rpc.ServiceMethod|ServiceMethod}.
	*
	* Differs from {@link RPCImplCallback} in that it is an actual callback of a service method which may not return `response = null`.
	* @typedef rpc.ServiceMethodCallback
	* @template TRes extends Message<TRes>
	* @type {function}
	* @param {Error|null} error Error, if any
	* @param {TRes} [response] Response message
	* @returns {undefined}
	*/
	/**
	* A service method part of a {@link rpc.Service} as created by {@link Service.create}.
	* @typedef rpc.ServiceMethod
	* @template TReq extends Message<TReq>
	* @template TRes extends Message<TRes>
	* @type {{
	*   (request: TReq|Properties<TReq>, callback: rpc.ServiceMethodCallback<TRes>): void;
	*   (request: TReq|Properties<TReq>): Promise<TRes>;
	*   readonly name: string;
	*   readonly path: string;
	*   readonly requestType: string;
	*   readonly responseType: string;
	*   readonly requestStream: true|undefined;
	*   readonly responseStream: true|undefined;
	* }}
	*/
	/**
	* Constructs a new RPC service instance.
	* @classdesc An RPC service as returned by {@link Service#create}.
	* @exports rpc.Service
	* @extends util.EventEmitter
	* @constructor
	* @param {RPCImpl} rpcImpl RPC implementation
	* @param {boolean} [requestDelimited=false] Whether requests are length-delimited
	* @param {boolean} [responseDelimited=false] Whether responses are length-delimited
	*/
	function Service(rpcImpl, requestDelimited, responseDelimited) {
		if (typeof rpcImpl !== "function") throw TypeError("rpcImpl must be a function");
		util.EventEmitter.call(this);
		/**
		* RPC implementation. Becomes `null` once the service is ended.
		* @type {RPCImpl|null}
		*/
		this.rpcImpl = rpcImpl;
		/**
		* Whether requests are length-delimited.
		* @type {boolean}
		*/
		this.requestDelimited = Boolean(requestDelimited);
		/**
		* Whether responses are length-delimited.
		* @type {boolean}
		*/
		this.responseDelimited = Boolean(responseDelimited);
	}
	/**
	* Calls a service method through {@link rpc.Service#rpcImpl|rpcImpl}.
	* @param {Method|rpc.ServiceMethod<TReq,TRes>} method Reflected or static method
	* @param {Constructor<TReq>} requestCtor Request constructor
	* @param {Constructor<TRes>} responseCtor Response constructor
	* @param {TReq|Properties<TReq>} request Request message or plain object
	* @param {rpc.ServiceMethodCallback<TRes>} callback Service callback
	* @returns {undefined}
	* @template TReq extends Message<TReq>
	* @template TRes extends Message<TRes>
	*/
	Service.prototype.rpcCall = function rpcCall(method, requestCtor, responseCtor, request, callback) {
		if (!request) throw TypeError("request must be specified");
		var self = this;
		if (!callback) return util.asPromise(rpcCall, self, method, requestCtor, responseCtor, request);
		if (!self.rpcImpl) {
			setTimeout(function() {
				callback(Error("already ended"));
			}, 0);
			return;
		}
		try {
			return self.rpcImpl(method, requestCtor[self.requestDelimited ? "encodeDelimited" : "encode"](request).finish(), function rpcCallback(err, response) {
				if (err) {
					self.emit("error", err, method);
					return callback(err);
				}
				if (response === null) {
					self.end(true);
					return;
				}
				if (!(response instanceof responseCtor)) try {
					response = responseCtor[self.responseDelimited ? "decodeDelimited" : "decode"](response);
				} catch (err) {
					self.emit("error", err, method);
					return callback(err);
				}
				self.emit("data", response, method);
				return callback(null, response);
			});
		} catch (err) {
			self.emit("error", err, method);
			setTimeout(function() {
				callback(err);
			}, 0);
			return;
		}
	};
	/**
	* Ends this service and emits the `end` event.
	* @param {boolean} [endedByRPC=false] Whether the service has been ended by the RPC implementation.
	* @returns {rpc.Service} `this`
	*/
	Service.prototype.end = function end(endedByRPC) {
		if (this.rpcImpl) {
			if (!endedByRPC) this.rpcImpl(null, null, null);
			this.rpcImpl = null;
			this.emit("end").off();
		}
		return this;
	};
}));
//#endregion
//#region node_modules/protobufjs/src/rpc.js
var require_rpc = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Streaming RPC helpers.
	* @namespace
	*/
	var rpc = exports;
	/**
	* RPC implementation passed to {@link Service#create} performing a service request on network level, i.e. by utilizing http requests or websockets.
	* @typedef RPCImpl
	* @type {function}
	* @param {Method|rpc.ServiceMethod<Message<{}>,Message<{}>>} method Reflected or static method being called
	* @param {Uint8Array} requestData Request data
	* @param {RPCImplCallback} callback Callback function
	* @returns {undefined}
	* @example
	* function rpcImpl(method, requestData, callback) {
	*     if (protobuf.util.lcFirst(method.name) !== "myMethod") // compatible with static code
	*         throw Error("no such method");
	*     asynchronouslyObtainAResponse(requestData, function(err, responseData) {
	*         callback(err, responseData);
	*     });
	* }
	*/
	/**
	* Node-style callback as used by {@link RPCImpl}.
	* @typedef RPCImplCallback
	* @type {function}
	* @param {Error|null} error Error, if any, otherwise `null`
	* @param {Uint8Array|null} [response] Response data or `null` to signal end of stream, if there hasn't been an error
	* @returns {undefined}
	*/
	rpc.Service = require_service();
}));
//#endregion
//#region node_modules/protobufjs/src/roots.js
var require_roots = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = Object.create(null);
}));
/**
* Named roots.
* This is where pbjs stores generated structures (the option `-r, --root` specifies a name).
* Can also be used manually to make roots available across modules.
* @name roots
* @type {Object.<string,Root>}
* @example
* // pbjs -r myroot -o compiled.js ...
*
* // in another module:
* require("./compiled.js");
*
* // in any subsequent module:
* var root = protobuf.roots["myroot"];
*/
//#endregion
//#region node_modules/protobufjs/src/index-minimal.js
var require_index_minimal = /* @__PURE__ */ __commonJSMin(((exports) => {
	/**
	* Build type, one of `"full"`, `"light"` or `"minimal"`.
	* @name build
	* @type {string}
	* @const
	*/
	exports.build = "minimal";
	exports.Writer = require_writer();
	exports.BufferWriter = require_writer_buffer();
	exports.Reader = require_reader();
	exports.BufferReader = require_reader_buffer();
	exports.util = require_minimal$1();
	exports.rpc = require_rpc();
	exports.roots = require_roots();
	exports.configure = configure;
	/* istanbul ignore next */
	/**
	* Reconfigures the library according to the environment.
	* @returns {undefined}
	*/
	function configure() {
		exports.util.LongBits._configure(exports.util.Long);
		exports.Writer._configure(exports.BufferWriter);
		exports.Reader._configure(exports.BufferReader);
	}
	configure();
}));
//#endregion
//#region node_modules/protobufjs/minimal.js
var require_minimal = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_index_minimal();
}));
//#endregion
//#region node_modules/gtfs-realtime-bindings/gtfs-realtime.js
var require_gtfs_realtime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	var $protobuf = require_minimal();
	var $Reader = $protobuf.Reader;
	var $Writer = $protobuf.Writer;
	var $util = $protobuf.util;
	var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});
	$root.transit_realtime = (function() {
		/**
		* Namespace transit_realtime.
		* @exports transit_realtime
		* @namespace
		*/
		var transit_realtime = {};
		transit_realtime.FeedMessage = (function() {
			/**
			* Properties of a FeedMessage.
			* @memberof transit_realtime
			* @interface IFeedMessage
			* @property {transit_realtime.IFeedHeader} header FeedMessage header
			* @property {Array.<transit_realtime.IFeedEntity>|null} [entity] FeedMessage entity
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new FeedMessage.
			* @memberof transit_realtime
			* @classdesc Represents a FeedMessage.
			* @implements IFeedMessage
			* @constructor
			* @param {transit_realtime.IFeedMessage=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function FeedMessage(properties) {
				this.entity = [];
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* FeedMessage header.
			* @member {transit_realtime.IFeedHeader} header
			* @memberof transit_realtime.FeedMessage
			* @instance
			*/
			FeedMessage.prototype.header = null;
			/**
			* FeedMessage entity.
			* @member {Array.<transit_realtime.IFeedEntity>} entity
			* @memberof transit_realtime.FeedMessage
			* @instance
			*/
			FeedMessage.prototype.entity = $util.emptyArray;
			/**
			* Creates a new FeedMessage instance using the specified properties.
			* @function create
			* @memberof transit_realtime.FeedMessage
			* @static
			* @param {transit_realtime.IFeedMessage=} [properties] Properties to set
			* @returns {transit_realtime.FeedMessage} FeedMessage instance
			*/
			FeedMessage.create = function create(properties) {
				return new FeedMessage(properties);
			};
			/**
			* Encodes the specified FeedMessage message. Does not implicitly {@link transit_realtime.FeedMessage.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.FeedMessage
			* @static
			* @param {transit_realtime.IFeedMessage} message FeedMessage message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			FeedMessage.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				$root.transit_realtime.FeedHeader.encode(message.header, writer.uint32(10).fork()).ldelim();
				if (message.entity != null && message.entity.length) for (var i = 0; i < message.entity.length; ++i) $root.transit_realtime.FeedEntity.encode(message.entity[i], writer.uint32(18).fork()).ldelim();
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified FeedMessage message, length delimited. Does not implicitly {@link transit_realtime.FeedMessage.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.FeedMessage
			* @static
			* @param {transit_realtime.IFeedMessage} message FeedMessage message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			FeedMessage.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a FeedMessage message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.FeedMessage
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.FeedMessage} FeedMessage
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			FeedMessage.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.FeedMessage();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							message.header = $root.transit_realtime.FeedHeader.decode(reader, reader.uint32(), void 0, _depth + 1, message.header);
							continue;
						case 2:
							if (wireType !== 2) break;
							if (!(message.entity && message.entity.length)) message.entity = [];
							message.entity.push($root.transit_realtime.FeedEntity.decode(reader, reader.uint32(), void 0, _depth + 1));
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				if (!message.hasOwnProperty("header")) throw $util.ProtocolError("missing required 'header'", { instance: message });
				return message;
			};
			/**
			* Decodes a FeedMessage message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.FeedMessage
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.FeedMessage} FeedMessage
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			FeedMessage.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a FeedMessage message.
			* @function verify
			* @memberof transit_realtime.FeedMessage
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			FeedMessage.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				var error = $root.transit_realtime.FeedHeader.verify(message.header, _depth + 1);
				if (error) return "header." + error;
				if (message.entity != null && message.hasOwnProperty("entity")) {
					if (!Array.isArray(message.entity)) return "entity: array expected";
					for (var i = 0; i < message.entity.length; ++i) {
						var error = $root.transit_realtime.FeedEntity.verify(message.entity[i], _depth + 1);
						if (error) return "entity." + error;
					}
				}
				return null;
			};
			/**
			* Creates a FeedMessage message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.FeedMessage
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.FeedMessage} FeedMessage
			*/
			FeedMessage.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.FeedMessage) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.FeedMessage();
				if (object.header != null) {
					if (typeof object.header !== "object") throw TypeError(".transit_realtime.FeedMessage.header: object expected");
					message.header = $root.transit_realtime.FeedHeader.fromObject(object.header, _depth + 1);
				}
				if (object.entity) {
					if (!Array.isArray(object.entity)) throw TypeError(".transit_realtime.FeedMessage.entity: array expected");
					message.entity = Array(object.entity.length);
					for (var i = 0; i < object.entity.length; ++i) {
						if (typeof object.entity[i] !== "object") throw TypeError(".transit_realtime.FeedMessage.entity: object expected");
						message.entity[i] = $root.transit_realtime.FeedEntity.fromObject(object.entity[i], _depth + 1);
					}
				}
				return message;
			};
			/**
			* Creates a plain object from a FeedMessage message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.FeedMessage
			* @static
			* @param {transit_realtime.FeedMessage} message FeedMessage
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			FeedMessage.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.arrays || options.defaults) object.entity = [];
				if (options.defaults) object.header = null;
				if (message.header != null && message.hasOwnProperty("header")) object.header = $root.transit_realtime.FeedHeader.toObject(message.header, options);
				if (message.entity && message.entity.length) {
					object.entity = Array(message.entity.length);
					for (var j = 0; j < message.entity.length; ++j) object.entity[j] = $root.transit_realtime.FeedEntity.toObject(message.entity[j], options);
				}
				return object;
			};
			/**
			* Converts this FeedMessage to JSON.
			* @function toJSON
			* @memberof transit_realtime.FeedMessage
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			FeedMessage.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for FeedMessage
			* @function getTypeUrl
			* @memberof transit_realtime.FeedMessage
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			FeedMessage.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.FeedMessage";
			};
			return FeedMessage;
		})();
		transit_realtime.FeedHeader = (function() {
			/**
			* Properties of a FeedHeader.
			* @memberof transit_realtime
			* @interface IFeedHeader
			* @property {string} gtfsRealtimeVersion FeedHeader gtfsRealtimeVersion
			* @property {transit_realtime.FeedHeader.Incrementality|null} [incrementality] FeedHeader incrementality
			* @property {number|Long|null} [timestamp] FeedHeader timestamp
			* @property {string|null} [feedVersion] FeedHeader feedVersion
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new FeedHeader.
			* @memberof transit_realtime
			* @classdesc Represents a FeedHeader.
			* @implements IFeedHeader
			* @constructor
			* @param {transit_realtime.IFeedHeader=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function FeedHeader(properties) {
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* FeedHeader gtfsRealtimeVersion.
			* @member {string} gtfsRealtimeVersion
			* @memberof transit_realtime.FeedHeader
			* @instance
			*/
			FeedHeader.prototype.gtfsRealtimeVersion = "";
			/**
			* FeedHeader incrementality.
			* @member {transit_realtime.FeedHeader.Incrementality} incrementality
			* @memberof transit_realtime.FeedHeader
			* @instance
			*/
			FeedHeader.prototype.incrementality = 0;
			/**
			* FeedHeader timestamp.
			* @member {number|Long} timestamp
			* @memberof transit_realtime.FeedHeader
			* @instance
			*/
			FeedHeader.prototype.timestamp = $util.Long ? $util.Long.fromBits(0, 0, true) : 0;
			/**
			* FeedHeader feedVersion.
			* @member {string} feedVersion
			* @memberof transit_realtime.FeedHeader
			* @instance
			*/
			FeedHeader.prototype.feedVersion = "";
			/**
			* Creates a new FeedHeader instance using the specified properties.
			* @function create
			* @memberof transit_realtime.FeedHeader
			* @static
			* @param {transit_realtime.IFeedHeader=} [properties] Properties to set
			* @returns {transit_realtime.FeedHeader} FeedHeader instance
			*/
			FeedHeader.create = function create(properties) {
				return new FeedHeader(properties);
			};
			/**
			* Encodes the specified FeedHeader message. Does not implicitly {@link transit_realtime.FeedHeader.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.FeedHeader
			* @static
			* @param {transit_realtime.IFeedHeader} message FeedHeader message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			FeedHeader.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				writer.uint32(10).string(message.gtfsRealtimeVersion);
				if (message.incrementality != null && Object.hasOwnProperty.call(message, "incrementality")) writer.uint32(16).int32(message.incrementality);
				if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp")) writer.uint32(24).uint64(message.timestamp);
				if (message.feedVersion != null && Object.hasOwnProperty.call(message, "feedVersion")) writer.uint32(34).string(message.feedVersion);
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified FeedHeader message, length delimited. Does not implicitly {@link transit_realtime.FeedHeader.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.FeedHeader
			* @static
			* @param {transit_realtime.IFeedHeader} message FeedHeader message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			FeedHeader.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a FeedHeader message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.FeedHeader
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.FeedHeader} FeedHeader
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			FeedHeader.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.FeedHeader();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							message.gtfsRealtimeVersion = reader.string();
							continue;
						case 2:
							if (wireType !== 0) break;
							message.incrementality = reader.int32();
							continue;
						case 3:
							if (wireType !== 0) break;
							message.timestamp = reader.uint64();
							continue;
						case 4:
							if (wireType !== 2) break;
							message.feedVersion = reader.string();
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				if (!message.hasOwnProperty("gtfsRealtimeVersion")) throw $util.ProtocolError("missing required 'gtfsRealtimeVersion'", { instance: message });
				return message;
			};
			/**
			* Decodes a FeedHeader message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.FeedHeader
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.FeedHeader} FeedHeader
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			FeedHeader.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a FeedHeader message.
			* @function verify
			* @memberof transit_realtime.FeedHeader
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			FeedHeader.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (!$util.isString(message.gtfsRealtimeVersion)) return "gtfsRealtimeVersion: string expected";
				if (message.incrementality != null && message.hasOwnProperty("incrementality")) switch (message.incrementality) {
					default: return "incrementality: enum value expected";
					case 0:
					case 1:
				}
				if (message.timestamp != null && message.hasOwnProperty("timestamp")) {
					if (!$util.isInteger(message.timestamp) && !(message.timestamp && $util.isInteger(message.timestamp.low) && $util.isInteger(message.timestamp.high))) return "timestamp: integer|Long expected";
				}
				if (message.feedVersion != null && message.hasOwnProperty("feedVersion")) {
					if (!$util.isString(message.feedVersion)) return "feedVersion: string expected";
				}
				return null;
			};
			/**
			* Creates a FeedHeader message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.FeedHeader
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.FeedHeader} FeedHeader
			*/
			FeedHeader.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.FeedHeader) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.FeedHeader();
				if (object.gtfsRealtimeVersion != null) message.gtfsRealtimeVersion = String(object.gtfsRealtimeVersion);
				switch (object.incrementality) {
					default:
						if (typeof object.incrementality === "number") {
							message.incrementality = object.incrementality;
							break;
						}
						break;
					case "FULL_DATASET":
					case 0:
						message.incrementality = 0;
						break;
					case "DIFFERENTIAL":
					case 1: message.incrementality = 1;
				}
				if (object.timestamp != null) {
					if ($util.Long) (message.timestamp = $util.Long.fromValue(object.timestamp)).unsigned = true;
					else if (typeof object.timestamp === "string") message.timestamp = parseInt(object.timestamp, 10);
					else if (typeof object.timestamp === "number") message.timestamp = object.timestamp;
					else if (typeof object.timestamp === "object") message.timestamp = new $util.LongBits(object.timestamp.low >>> 0, object.timestamp.high >>> 0).toNumber(true);
				}
				if (object.feedVersion != null) message.feedVersion = String(object.feedVersion);
				return message;
			};
			/**
			* Creates a plain object from a FeedHeader message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.FeedHeader
			* @static
			* @param {transit_realtime.FeedHeader} message FeedHeader
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			FeedHeader.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.defaults) {
					object.gtfsRealtimeVersion = "";
					object.incrementality = options.enums === String ? "FULL_DATASET" : 0;
					if ($util.Long) {
						var long = new $util.Long(0, 0, true);
						object.timestamp = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
					} else object.timestamp = options.longs === String ? "0" : 0;
					object.feedVersion = "";
				}
				if (message.gtfsRealtimeVersion != null && message.hasOwnProperty("gtfsRealtimeVersion")) object.gtfsRealtimeVersion = message.gtfsRealtimeVersion;
				if (message.incrementality != null && message.hasOwnProperty("incrementality")) object.incrementality = options.enums === String ? $root.transit_realtime.FeedHeader.Incrementality[message.incrementality] === void 0 ? message.incrementality : $root.transit_realtime.FeedHeader.Incrementality[message.incrementality] : message.incrementality;
				if (message.timestamp != null && message.hasOwnProperty("timestamp")) if (typeof message.timestamp === "number") object.timestamp = options.longs === String ? String(message.timestamp) : message.timestamp;
				else object.timestamp = options.longs === String ? $util.Long.prototype.toString.call(message.timestamp) : options.longs === Number ? new $util.LongBits(message.timestamp.low >>> 0, message.timestamp.high >>> 0).toNumber(true) : message.timestamp;
				if (message.feedVersion != null && message.hasOwnProperty("feedVersion")) object.feedVersion = message.feedVersion;
				return object;
			};
			/**
			* Converts this FeedHeader to JSON.
			* @function toJSON
			* @memberof transit_realtime.FeedHeader
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			FeedHeader.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for FeedHeader
			* @function getTypeUrl
			* @memberof transit_realtime.FeedHeader
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			FeedHeader.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.FeedHeader";
			};
			/**
			* Incrementality enum.
			* @name transit_realtime.FeedHeader.Incrementality
			* @enum {number}
			* @property {number} FULL_DATASET=0 FULL_DATASET value
			* @property {number} DIFFERENTIAL=1 DIFFERENTIAL value
			*/
			FeedHeader.Incrementality = (function() {
				var valuesById = {}, values = Object.create(valuesById);
				values[valuesById[0] = "FULL_DATASET"] = 0;
				values[valuesById[1] = "DIFFERENTIAL"] = 1;
				return values;
			})();
			return FeedHeader;
		})();
		transit_realtime.FeedEntity = (function() {
			/**
			* Properties of a FeedEntity.
			* @memberof transit_realtime
			* @interface IFeedEntity
			* @property {string} id FeedEntity id
			* @property {boolean|null} [isDeleted] FeedEntity isDeleted
			* @property {transit_realtime.ITripUpdate|null} [tripUpdate] FeedEntity tripUpdate
			* @property {transit_realtime.IVehiclePosition|null} [vehicle] FeedEntity vehicle
			* @property {transit_realtime.IAlert|null} [alert] FeedEntity alert
			* @property {transit_realtime.IShape|null} [shape] FeedEntity shape
			* @property {transit_realtime.IStop|null} [stop] FeedEntity stop
			* @property {transit_realtime.ITripModifications|null} [tripModifications] FeedEntity tripModifications
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new FeedEntity.
			* @memberof transit_realtime
			* @classdesc Represents a FeedEntity.
			* @implements IFeedEntity
			* @constructor
			* @param {transit_realtime.IFeedEntity=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function FeedEntity(properties) {
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* FeedEntity id.
			* @member {string} id
			* @memberof transit_realtime.FeedEntity
			* @instance
			*/
			FeedEntity.prototype.id = "";
			/**
			* FeedEntity isDeleted.
			* @member {boolean} isDeleted
			* @memberof transit_realtime.FeedEntity
			* @instance
			*/
			FeedEntity.prototype.isDeleted = false;
			/**
			* FeedEntity tripUpdate.
			* @member {transit_realtime.ITripUpdate|null|undefined} tripUpdate
			* @memberof transit_realtime.FeedEntity
			* @instance
			*/
			FeedEntity.prototype.tripUpdate = null;
			/**
			* FeedEntity vehicle.
			* @member {transit_realtime.IVehiclePosition|null|undefined} vehicle
			* @memberof transit_realtime.FeedEntity
			* @instance
			*/
			FeedEntity.prototype.vehicle = null;
			/**
			* FeedEntity alert.
			* @member {transit_realtime.IAlert|null|undefined} alert
			* @memberof transit_realtime.FeedEntity
			* @instance
			*/
			FeedEntity.prototype.alert = null;
			/**
			* FeedEntity shape.
			* @member {transit_realtime.IShape|null|undefined} shape
			* @memberof transit_realtime.FeedEntity
			* @instance
			*/
			FeedEntity.prototype.shape = null;
			/**
			* FeedEntity stop.
			* @member {transit_realtime.IStop|null|undefined} stop
			* @memberof transit_realtime.FeedEntity
			* @instance
			*/
			FeedEntity.prototype.stop = null;
			/**
			* FeedEntity tripModifications.
			* @member {transit_realtime.ITripModifications|null|undefined} tripModifications
			* @memberof transit_realtime.FeedEntity
			* @instance
			*/
			FeedEntity.prototype.tripModifications = null;
			/**
			* Creates a new FeedEntity instance using the specified properties.
			* @function create
			* @memberof transit_realtime.FeedEntity
			* @static
			* @param {transit_realtime.IFeedEntity=} [properties] Properties to set
			* @returns {transit_realtime.FeedEntity} FeedEntity instance
			*/
			FeedEntity.create = function create(properties) {
				return new FeedEntity(properties);
			};
			/**
			* Encodes the specified FeedEntity message. Does not implicitly {@link transit_realtime.FeedEntity.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.FeedEntity
			* @static
			* @param {transit_realtime.IFeedEntity} message FeedEntity message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			FeedEntity.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				writer.uint32(10).string(message.id);
				if (message.isDeleted != null && Object.hasOwnProperty.call(message, "isDeleted")) writer.uint32(16).bool(message.isDeleted);
				if (message.tripUpdate != null && Object.hasOwnProperty.call(message, "tripUpdate")) $root.transit_realtime.TripUpdate.encode(message.tripUpdate, writer.uint32(26).fork()).ldelim();
				if (message.vehicle != null && Object.hasOwnProperty.call(message, "vehicle")) $root.transit_realtime.VehiclePosition.encode(message.vehicle, writer.uint32(34).fork()).ldelim();
				if (message.alert != null && Object.hasOwnProperty.call(message, "alert")) $root.transit_realtime.Alert.encode(message.alert, writer.uint32(42).fork()).ldelim();
				if (message.shape != null && Object.hasOwnProperty.call(message, "shape")) $root.transit_realtime.Shape.encode(message.shape, writer.uint32(50).fork()).ldelim();
				if (message.stop != null && Object.hasOwnProperty.call(message, "stop")) $root.transit_realtime.Stop.encode(message.stop, writer.uint32(58).fork()).ldelim();
				if (message.tripModifications != null && Object.hasOwnProperty.call(message, "tripModifications")) $root.transit_realtime.TripModifications.encode(message.tripModifications, writer.uint32(66).fork()).ldelim();
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified FeedEntity message, length delimited. Does not implicitly {@link transit_realtime.FeedEntity.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.FeedEntity
			* @static
			* @param {transit_realtime.IFeedEntity} message FeedEntity message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			FeedEntity.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a FeedEntity message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.FeedEntity
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.FeedEntity} FeedEntity
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			FeedEntity.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.FeedEntity();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							message.id = reader.string();
							continue;
						case 2:
							if (wireType !== 0) break;
							message.isDeleted = reader.bool();
							continue;
						case 3:
							if (wireType !== 2) break;
							message.tripUpdate = $root.transit_realtime.TripUpdate.decode(reader, reader.uint32(), void 0, _depth + 1, message.tripUpdate);
							continue;
						case 4:
							if (wireType !== 2) break;
							message.vehicle = $root.transit_realtime.VehiclePosition.decode(reader, reader.uint32(), void 0, _depth + 1, message.vehicle);
							continue;
						case 5:
							if (wireType !== 2) break;
							message.alert = $root.transit_realtime.Alert.decode(reader, reader.uint32(), void 0, _depth + 1, message.alert);
							continue;
						case 6:
							if (wireType !== 2) break;
							message.shape = $root.transit_realtime.Shape.decode(reader, reader.uint32(), void 0, _depth + 1, message.shape);
							continue;
						case 7:
							if (wireType !== 2) break;
							message.stop = $root.transit_realtime.Stop.decode(reader, reader.uint32(), void 0, _depth + 1, message.stop);
							continue;
						case 8:
							if (wireType !== 2) break;
							message.tripModifications = $root.transit_realtime.TripModifications.decode(reader, reader.uint32(), void 0, _depth + 1, message.tripModifications);
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				if (!message.hasOwnProperty("id")) throw $util.ProtocolError("missing required 'id'", { instance: message });
				return message;
			};
			/**
			* Decodes a FeedEntity message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.FeedEntity
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.FeedEntity} FeedEntity
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			FeedEntity.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a FeedEntity message.
			* @function verify
			* @memberof transit_realtime.FeedEntity
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			FeedEntity.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (!$util.isString(message.id)) return "id: string expected";
				if (message.isDeleted != null && message.hasOwnProperty("isDeleted")) {
					if (typeof message.isDeleted !== "boolean") return "isDeleted: boolean expected";
				}
				if (message.tripUpdate != null && message.hasOwnProperty("tripUpdate")) {
					var error = $root.transit_realtime.TripUpdate.verify(message.tripUpdate, _depth + 1);
					if (error) return "tripUpdate." + error;
				}
				if (message.vehicle != null && message.hasOwnProperty("vehicle")) {
					var error = $root.transit_realtime.VehiclePosition.verify(message.vehicle, _depth + 1);
					if (error) return "vehicle." + error;
				}
				if (message.alert != null && message.hasOwnProperty("alert")) {
					var error = $root.transit_realtime.Alert.verify(message.alert, _depth + 1);
					if (error) return "alert." + error;
				}
				if (message.shape != null && message.hasOwnProperty("shape")) {
					var error = $root.transit_realtime.Shape.verify(message.shape, _depth + 1);
					if (error) return "shape." + error;
				}
				if (message.stop != null && message.hasOwnProperty("stop")) {
					var error = $root.transit_realtime.Stop.verify(message.stop, _depth + 1);
					if (error) return "stop." + error;
				}
				if (message.tripModifications != null && message.hasOwnProperty("tripModifications")) {
					var error = $root.transit_realtime.TripModifications.verify(message.tripModifications, _depth + 1);
					if (error) return "tripModifications." + error;
				}
				return null;
			};
			/**
			* Creates a FeedEntity message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.FeedEntity
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.FeedEntity} FeedEntity
			*/
			FeedEntity.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.FeedEntity) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.FeedEntity();
				if (object.id != null) message.id = String(object.id);
				if (object.isDeleted != null) message.isDeleted = Boolean(object.isDeleted);
				if (object.tripUpdate != null) {
					if (typeof object.tripUpdate !== "object") throw TypeError(".transit_realtime.FeedEntity.tripUpdate: object expected");
					message.tripUpdate = $root.transit_realtime.TripUpdate.fromObject(object.tripUpdate, _depth + 1);
				}
				if (object.vehicle != null) {
					if (typeof object.vehicle !== "object") throw TypeError(".transit_realtime.FeedEntity.vehicle: object expected");
					message.vehicle = $root.transit_realtime.VehiclePosition.fromObject(object.vehicle, _depth + 1);
				}
				if (object.alert != null) {
					if (typeof object.alert !== "object") throw TypeError(".transit_realtime.FeedEntity.alert: object expected");
					message.alert = $root.transit_realtime.Alert.fromObject(object.alert, _depth + 1);
				}
				if (object.shape != null) {
					if (typeof object.shape !== "object") throw TypeError(".transit_realtime.FeedEntity.shape: object expected");
					message.shape = $root.transit_realtime.Shape.fromObject(object.shape, _depth + 1);
				}
				if (object.stop != null) {
					if (typeof object.stop !== "object") throw TypeError(".transit_realtime.FeedEntity.stop: object expected");
					message.stop = $root.transit_realtime.Stop.fromObject(object.stop, _depth + 1);
				}
				if (object.tripModifications != null) {
					if (typeof object.tripModifications !== "object") throw TypeError(".transit_realtime.FeedEntity.tripModifications: object expected");
					message.tripModifications = $root.transit_realtime.TripModifications.fromObject(object.tripModifications, _depth + 1);
				}
				return message;
			};
			/**
			* Creates a plain object from a FeedEntity message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.FeedEntity
			* @static
			* @param {transit_realtime.FeedEntity} message FeedEntity
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			FeedEntity.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.defaults) {
					object.id = "";
					object.isDeleted = false;
					object.tripUpdate = null;
					object.vehicle = null;
					object.alert = null;
					object.shape = null;
					object.stop = null;
					object.tripModifications = null;
				}
				if (message.id != null && message.hasOwnProperty("id")) object.id = message.id;
				if (message.isDeleted != null && message.hasOwnProperty("isDeleted")) object.isDeleted = message.isDeleted;
				if (message.tripUpdate != null && message.hasOwnProperty("tripUpdate")) object.tripUpdate = $root.transit_realtime.TripUpdate.toObject(message.tripUpdate, options);
				if (message.vehicle != null && message.hasOwnProperty("vehicle")) object.vehicle = $root.transit_realtime.VehiclePosition.toObject(message.vehicle, options);
				if (message.alert != null && message.hasOwnProperty("alert")) object.alert = $root.transit_realtime.Alert.toObject(message.alert, options);
				if (message.shape != null && message.hasOwnProperty("shape")) object.shape = $root.transit_realtime.Shape.toObject(message.shape, options);
				if (message.stop != null && message.hasOwnProperty("stop")) object.stop = $root.transit_realtime.Stop.toObject(message.stop, options);
				if (message.tripModifications != null && message.hasOwnProperty("tripModifications")) object.tripModifications = $root.transit_realtime.TripModifications.toObject(message.tripModifications, options);
				return object;
			};
			/**
			* Converts this FeedEntity to JSON.
			* @function toJSON
			* @memberof transit_realtime.FeedEntity
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			FeedEntity.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for FeedEntity
			* @function getTypeUrl
			* @memberof transit_realtime.FeedEntity
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			FeedEntity.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.FeedEntity";
			};
			return FeedEntity;
		})();
		transit_realtime.TripUpdate = (function() {
			/**
			* Properties of a TripUpdate.
			* @memberof transit_realtime
			* @interface ITripUpdate
			* @property {transit_realtime.ITripDescriptor} trip TripUpdate trip
			* @property {transit_realtime.IVehicleDescriptor|null} [vehicle] TripUpdate vehicle
			* @property {Array.<transit_realtime.TripUpdate.IStopTimeUpdate>|null} [stopTimeUpdate] TripUpdate stopTimeUpdate
			* @property {number|Long|null} [timestamp] TripUpdate timestamp
			* @property {number|null} [delay] TripUpdate delay
			* @property {transit_realtime.TripUpdate.ITripProperties|null} [tripProperties] TripUpdate tripProperties
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new TripUpdate.
			* @memberof transit_realtime
			* @classdesc Represents a TripUpdate.
			* @implements ITripUpdate
			* @constructor
			* @param {transit_realtime.ITripUpdate=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function TripUpdate(properties) {
				this.stopTimeUpdate = [];
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* TripUpdate trip.
			* @member {transit_realtime.ITripDescriptor} trip
			* @memberof transit_realtime.TripUpdate
			* @instance
			*/
			TripUpdate.prototype.trip = null;
			/**
			* TripUpdate vehicle.
			* @member {transit_realtime.IVehicleDescriptor|null|undefined} vehicle
			* @memberof transit_realtime.TripUpdate
			* @instance
			*/
			TripUpdate.prototype.vehicle = null;
			/**
			* TripUpdate stopTimeUpdate.
			* @member {Array.<transit_realtime.TripUpdate.IStopTimeUpdate>} stopTimeUpdate
			* @memberof transit_realtime.TripUpdate
			* @instance
			*/
			TripUpdate.prototype.stopTimeUpdate = $util.emptyArray;
			/**
			* TripUpdate timestamp.
			* @member {number|Long} timestamp
			* @memberof transit_realtime.TripUpdate
			* @instance
			*/
			TripUpdate.prototype.timestamp = $util.Long ? $util.Long.fromBits(0, 0, true) : 0;
			/**
			* TripUpdate delay.
			* @member {number} delay
			* @memberof transit_realtime.TripUpdate
			* @instance
			*/
			TripUpdate.prototype.delay = 0;
			/**
			* TripUpdate tripProperties.
			* @member {transit_realtime.TripUpdate.ITripProperties|null|undefined} tripProperties
			* @memberof transit_realtime.TripUpdate
			* @instance
			*/
			TripUpdate.prototype.tripProperties = null;
			/**
			* Creates a new TripUpdate instance using the specified properties.
			* @function create
			* @memberof transit_realtime.TripUpdate
			* @static
			* @param {transit_realtime.ITripUpdate=} [properties] Properties to set
			* @returns {transit_realtime.TripUpdate} TripUpdate instance
			*/
			TripUpdate.create = function create(properties) {
				return new TripUpdate(properties);
			};
			/**
			* Encodes the specified TripUpdate message. Does not implicitly {@link transit_realtime.TripUpdate.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.TripUpdate
			* @static
			* @param {transit_realtime.ITripUpdate} message TripUpdate message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TripUpdate.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				$root.transit_realtime.TripDescriptor.encode(message.trip, writer.uint32(10).fork()).ldelim();
				if (message.stopTimeUpdate != null && message.stopTimeUpdate.length) for (var i = 0; i < message.stopTimeUpdate.length; ++i) $root.transit_realtime.TripUpdate.StopTimeUpdate.encode(message.stopTimeUpdate[i], writer.uint32(18).fork()).ldelim();
				if (message.vehicle != null && Object.hasOwnProperty.call(message, "vehicle")) $root.transit_realtime.VehicleDescriptor.encode(message.vehicle, writer.uint32(26).fork()).ldelim();
				if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp")) writer.uint32(32).uint64(message.timestamp);
				if (message.delay != null && Object.hasOwnProperty.call(message, "delay")) writer.uint32(40).int32(message.delay);
				if (message.tripProperties != null && Object.hasOwnProperty.call(message, "tripProperties")) $root.transit_realtime.TripUpdate.TripProperties.encode(message.tripProperties, writer.uint32(50).fork()).ldelim();
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified TripUpdate message, length delimited. Does not implicitly {@link transit_realtime.TripUpdate.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.TripUpdate
			* @static
			* @param {transit_realtime.ITripUpdate} message TripUpdate message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TripUpdate.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a TripUpdate message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.TripUpdate
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.TripUpdate} TripUpdate
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TripUpdate.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TripUpdate();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							message.trip = $root.transit_realtime.TripDescriptor.decode(reader, reader.uint32(), void 0, _depth + 1, message.trip);
							continue;
						case 3:
							if (wireType !== 2) break;
							message.vehicle = $root.transit_realtime.VehicleDescriptor.decode(reader, reader.uint32(), void 0, _depth + 1, message.vehicle);
							continue;
						case 2:
							if (wireType !== 2) break;
							if (!(message.stopTimeUpdate && message.stopTimeUpdate.length)) message.stopTimeUpdate = [];
							message.stopTimeUpdate.push($root.transit_realtime.TripUpdate.StopTimeUpdate.decode(reader, reader.uint32(), void 0, _depth + 1));
							continue;
						case 4:
							if (wireType !== 0) break;
							message.timestamp = reader.uint64();
							continue;
						case 5:
							if (wireType !== 0) break;
							message.delay = reader.int32();
							continue;
						case 6:
							if (wireType !== 2) break;
							message.tripProperties = $root.transit_realtime.TripUpdate.TripProperties.decode(reader, reader.uint32(), void 0, _depth + 1, message.tripProperties);
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				if (!message.hasOwnProperty("trip")) throw $util.ProtocolError("missing required 'trip'", { instance: message });
				return message;
			};
			/**
			* Decodes a TripUpdate message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.TripUpdate
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.TripUpdate} TripUpdate
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TripUpdate.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a TripUpdate message.
			* @function verify
			* @memberof transit_realtime.TripUpdate
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			TripUpdate.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				var error = $root.transit_realtime.TripDescriptor.verify(message.trip, _depth + 1);
				if (error) return "trip." + error;
				if (message.vehicle != null && message.hasOwnProperty("vehicle")) {
					var error = $root.transit_realtime.VehicleDescriptor.verify(message.vehicle, _depth + 1);
					if (error) return "vehicle." + error;
				}
				if (message.stopTimeUpdate != null && message.hasOwnProperty("stopTimeUpdate")) {
					if (!Array.isArray(message.stopTimeUpdate)) return "stopTimeUpdate: array expected";
					for (var i = 0; i < message.stopTimeUpdate.length; ++i) {
						var error = $root.transit_realtime.TripUpdate.StopTimeUpdate.verify(message.stopTimeUpdate[i], _depth + 1);
						if (error) return "stopTimeUpdate." + error;
					}
				}
				if (message.timestamp != null && message.hasOwnProperty("timestamp")) {
					if (!$util.isInteger(message.timestamp) && !(message.timestamp && $util.isInteger(message.timestamp.low) && $util.isInteger(message.timestamp.high))) return "timestamp: integer|Long expected";
				}
				if (message.delay != null && message.hasOwnProperty("delay")) {
					if (!$util.isInteger(message.delay)) return "delay: integer expected";
				}
				if (message.tripProperties != null && message.hasOwnProperty("tripProperties")) {
					var error = $root.transit_realtime.TripUpdate.TripProperties.verify(message.tripProperties, _depth + 1);
					if (error) return "tripProperties." + error;
				}
				return null;
			};
			/**
			* Creates a TripUpdate message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.TripUpdate
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.TripUpdate} TripUpdate
			*/
			TripUpdate.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.TripUpdate) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.TripUpdate();
				if (object.trip != null) {
					if (typeof object.trip !== "object") throw TypeError(".transit_realtime.TripUpdate.trip: object expected");
					message.trip = $root.transit_realtime.TripDescriptor.fromObject(object.trip, _depth + 1);
				}
				if (object.vehicle != null) {
					if (typeof object.vehicle !== "object") throw TypeError(".transit_realtime.TripUpdate.vehicle: object expected");
					message.vehicle = $root.transit_realtime.VehicleDescriptor.fromObject(object.vehicle, _depth + 1);
				}
				if (object.stopTimeUpdate) {
					if (!Array.isArray(object.stopTimeUpdate)) throw TypeError(".transit_realtime.TripUpdate.stopTimeUpdate: array expected");
					message.stopTimeUpdate = Array(object.stopTimeUpdate.length);
					for (var i = 0; i < object.stopTimeUpdate.length; ++i) {
						if (typeof object.stopTimeUpdate[i] !== "object") throw TypeError(".transit_realtime.TripUpdate.stopTimeUpdate: object expected");
						message.stopTimeUpdate[i] = $root.transit_realtime.TripUpdate.StopTimeUpdate.fromObject(object.stopTimeUpdate[i], _depth + 1);
					}
				}
				if (object.timestamp != null) {
					if ($util.Long) (message.timestamp = $util.Long.fromValue(object.timestamp)).unsigned = true;
					else if (typeof object.timestamp === "string") message.timestamp = parseInt(object.timestamp, 10);
					else if (typeof object.timestamp === "number") message.timestamp = object.timestamp;
					else if (typeof object.timestamp === "object") message.timestamp = new $util.LongBits(object.timestamp.low >>> 0, object.timestamp.high >>> 0).toNumber(true);
				}
				if (object.delay != null) message.delay = object.delay | 0;
				if (object.tripProperties != null) {
					if (typeof object.tripProperties !== "object") throw TypeError(".transit_realtime.TripUpdate.tripProperties: object expected");
					message.tripProperties = $root.transit_realtime.TripUpdate.TripProperties.fromObject(object.tripProperties, _depth + 1);
				}
				return message;
			};
			/**
			* Creates a plain object from a TripUpdate message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.TripUpdate
			* @static
			* @param {transit_realtime.TripUpdate} message TripUpdate
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			TripUpdate.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.arrays || options.defaults) object.stopTimeUpdate = [];
				if (options.defaults) {
					object.trip = null;
					object.vehicle = null;
					if ($util.Long) {
						var long = new $util.Long(0, 0, true);
						object.timestamp = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
					} else object.timestamp = options.longs === String ? "0" : 0;
					object.delay = 0;
					object.tripProperties = null;
				}
				if (message.trip != null && message.hasOwnProperty("trip")) object.trip = $root.transit_realtime.TripDescriptor.toObject(message.trip, options);
				if (message.stopTimeUpdate && message.stopTimeUpdate.length) {
					object.stopTimeUpdate = Array(message.stopTimeUpdate.length);
					for (var j = 0; j < message.stopTimeUpdate.length; ++j) object.stopTimeUpdate[j] = $root.transit_realtime.TripUpdate.StopTimeUpdate.toObject(message.stopTimeUpdate[j], options);
				}
				if (message.vehicle != null && message.hasOwnProperty("vehicle")) object.vehicle = $root.transit_realtime.VehicleDescriptor.toObject(message.vehicle, options);
				if (message.timestamp != null && message.hasOwnProperty("timestamp")) if (typeof message.timestamp === "number") object.timestamp = options.longs === String ? String(message.timestamp) : message.timestamp;
				else object.timestamp = options.longs === String ? $util.Long.prototype.toString.call(message.timestamp) : options.longs === Number ? new $util.LongBits(message.timestamp.low >>> 0, message.timestamp.high >>> 0).toNumber(true) : message.timestamp;
				if (message.delay != null && message.hasOwnProperty("delay")) object.delay = message.delay;
				if (message.tripProperties != null && message.hasOwnProperty("tripProperties")) object.tripProperties = $root.transit_realtime.TripUpdate.TripProperties.toObject(message.tripProperties, options);
				return object;
			};
			/**
			* Converts this TripUpdate to JSON.
			* @function toJSON
			* @memberof transit_realtime.TripUpdate
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			TripUpdate.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for TripUpdate
			* @function getTypeUrl
			* @memberof transit_realtime.TripUpdate
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			TripUpdate.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.TripUpdate";
			};
			TripUpdate.StopTimeEvent = (function() {
				/**
				* Properties of a StopTimeEvent.
				* @memberof transit_realtime.TripUpdate
				* @interface IStopTimeEvent
				* @property {number|null} [delay] StopTimeEvent delay
				* @property {number|Long|null} [time] StopTimeEvent time
				* @property {number|null} [uncertainty] StopTimeEvent uncertainty
				* @property {number|Long|null} [scheduledTime] StopTimeEvent scheduledTime
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				/**
				* Constructs a new StopTimeEvent.
				* @memberof transit_realtime.TripUpdate
				* @classdesc Represents a StopTimeEvent.
				* @implements IStopTimeEvent
				* @constructor
				* @param {transit_realtime.TripUpdate.IStopTimeEvent=} [properties] Properties to set
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				function StopTimeEvent(properties) {
					if (properties) {
						for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
					}
				}
				/**
				* StopTimeEvent delay.
				* @member {number} delay
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @instance
				*/
				StopTimeEvent.prototype.delay = 0;
				/**
				* StopTimeEvent time.
				* @member {number|Long} time
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @instance
				*/
				StopTimeEvent.prototype.time = $util.Long ? $util.Long.fromBits(0, 0, false) : 0;
				/**
				* StopTimeEvent uncertainty.
				* @member {number} uncertainty
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @instance
				*/
				StopTimeEvent.prototype.uncertainty = 0;
				/**
				* StopTimeEvent scheduledTime.
				* @member {number|Long} scheduledTime
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @instance
				*/
				StopTimeEvent.prototype.scheduledTime = $util.Long ? $util.Long.fromBits(0, 0, false) : 0;
				/**
				* Creates a new StopTimeEvent instance using the specified properties.
				* @function create
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @static
				* @param {transit_realtime.TripUpdate.IStopTimeEvent=} [properties] Properties to set
				* @returns {transit_realtime.TripUpdate.StopTimeEvent} StopTimeEvent instance
				*/
				StopTimeEvent.create = function create(properties) {
					return new StopTimeEvent(properties);
				};
				/**
				* Encodes the specified StopTimeEvent message. Does not implicitly {@link transit_realtime.TripUpdate.StopTimeEvent.verify|verify} messages.
				* @function encode
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @static
				* @param {transit_realtime.TripUpdate.IStopTimeEvent} message StopTimeEvent message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				StopTimeEvent.encode = function encode(message, writer) {
					if (!writer) writer = $Writer.create();
					if (message.delay != null && Object.hasOwnProperty.call(message, "delay")) writer.uint32(8).int32(message.delay);
					if (message.time != null && Object.hasOwnProperty.call(message, "time")) writer.uint32(16).int64(message.time);
					if (message.uncertainty != null && Object.hasOwnProperty.call(message, "uncertainty")) writer.uint32(24).int32(message.uncertainty);
					if (message.scheduledTime != null && Object.hasOwnProperty.call(message, "scheduledTime")) writer.uint32(32).int64(message.scheduledTime);
					if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
					return writer;
				};
				/**
				* Encodes the specified StopTimeEvent message, length delimited. Does not implicitly {@link transit_realtime.TripUpdate.StopTimeEvent.verify|verify} messages.
				* @function encodeDelimited
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @static
				* @param {transit_realtime.TripUpdate.IStopTimeEvent} message StopTimeEvent message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				StopTimeEvent.encodeDelimited = function encodeDelimited(message, writer) {
					return this.encode(message, writer).ldelim();
				};
				/**
				* Decodes a StopTimeEvent message from the specified reader or buffer.
				* @function decode
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @param {number} [length] Message length if known beforehand
				* @returns {transit_realtime.TripUpdate.StopTimeEvent} StopTimeEvent
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				StopTimeEvent.decode = function decode(reader, length, _end, _depth, _target) {
					if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
					if (_depth === void 0) _depth = 0;
					if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
					var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TripUpdate.StopTimeEvent();
					while (reader.pos < end) {
						var start = reader.pos;
						var tag = reader.tag();
						if (tag === _end) {
							_end = void 0;
							break;
						}
						var wireType = tag & 7;
						switch (tag >>>= 3) {
							case 1:
								if (wireType !== 0) break;
								message.delay = reader.int32();
								continue;
							case 2:
								if (wireType !== 0) break;
								message.time = reader.int64();
								continue;
							case 3:
								if (wireType !== 0) break;
								message.uncertainty = reader.int32();
								continue;
							case 4:
								if (wireType !== 0) break;
								message.scheduledTime = reader.int64();
								continue;
						}
						reader.skipType(wireType, _depth, tag);
						$util.makeProp(message, "$unknowns", false);
						(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
					}
					if (_end !== void 0) throw Error("missing end group");
					return message;
				};
				/**
				* Decodes a StopTimeEvent message from the specified reader or buffer, length delimited.
				* @function decodeDelimited
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @returns {transit_realtime.TripUpdate.StopTimeEvent} StopTimeEvent
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				StopTimeEvent.decodeDelimited = function decodeDelimited(reader) {
					if (!(reader instanceof $Reader)) reader = new $Reader(reader);
					return this.decode(reader, reader.uint32());
				};
				/**
				* Verifies a StopTimeEvent message.
				* @function verify
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @static
				* @param {Object.<string,*>} message Plain object to verify
				* @returns {string|null} `null` if valid, otherwise the reason why it is not
				*/
				StopTimeEvent.verify = function verify(message, _depth) {
					if (typeof message !== "object" || message === null) return "object expected";
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) return "max depth exceeded";
					if (message.delay != null && message.hasOwnProperty("delay")) {
						if (!$util.isInteger(message.delay)) return "delay: integer expected";
					}
					if (message.time != null && message.hasOwnProperty("time")) {
						if (!$util.isInteger(message.time) && !(message.time && $util.isInteger(message.time.low) && $util.isInteger(message.time.high))) return "time: integer|Long expected";
					}
					if (message.uncertainty != null && message.hasOwnProperty("uncertainty")) {
						if (!$util.isInteger(message.uncertainty)) return "uncertainty: integer expected";
					}
					if (message.scheduledTime != null && message.hasOwnProperty("scheduledTime")) {
						if (!$util.isInteger(message.scheduledTime) && !(message.scheduledTime && $util.isInteger(message.scheduledTime.low) && $util.isInteger(message.scheduledTime.high))) return "scheduledTime: integer|Long expected";
					}
					return null;
				};
				/**
				* Creates a StopTimeEvent message from a plain object. Also converts values to their respective internal types.
				* @function fromObject
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @static
				* @param {Object.<string,*>} object Plain object
				* @returns {transit_realtime.TripUpdate.StopTimeEvent} StopTimeEvent
				*/
				StopTimeEvent.fromObject = function fromObject(object, _depth) {
					if (object instanceof $root.transit_realtime.TripUpdate.StopTimeEvent) return object;
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
					var message = new $root.transit_realtime.TripUpdate.StopTimeEvent();
					if (object.delay != null) message.delay = object.delay | 0;
					if (object.time != null) {
						if ($util.Long) (message.time = $util.Long.fromValue(object.time)).unsigned = false;
						else if (typeof object.time === "string") message.time = parseInt(object.time, 10);
						else if (typeof object.time === "number") message.time = object.time;
						else if (typeof object.time === "object") message.time = new $util.LongBits(object.time.low >>> 0, object.time.high >>> 0).toNumber();
					}
					if (object.uncertainty != null) message.uncertainty = object.uncertainty | 0;
					if (object.scheduledTime != null) {
						if ($util.Long) (message.scheduledTime = $util.Long.fromValue(object.scheduledTime)).unsigned = false;
						else if (typeof object.scheduledTime === "string") message.scheduledTime = parseInt(object.scheduledTime, 10);
						else if (typeof object.scheduledTime === "number") message.scheduledTime = object.scheduledTime;
						else if (typeof object.scheduledTime === "object") message.scheduledTime = new $util.LongBits(object.scheduledTime.low >>> 0, object.scheduledTime.high >>> 0).toNumber();
					}
					return message;
				};
				/**
				* Creates a plain object from a StopTimeEvent message. Also converts values to other types if specified.
				* @function toObject
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @static
				* @param {transit_realtime.TripUpdate.StopTimeEvent} message StopTimeEvent
				* @param {$protobuf.IConversionOptions} [options] Conversion options
				* @returns {Object.<string,*>} Plain object
				*/
				StopTimeEvent.toObject = function toObject(message, options) {
					if (!options) options = {};
					var object = {};
					if (options.defaults) {
						object.delay = 0;
						if ($util.Long) {
							var long = new $util.Long(0, 0, false);
							object.time = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
						} else object.time = options.longs === String ? "0" : 0;
						object.uncertainty = 0;
						if ($util.Long) {
							var long = new $util.Long(0, 0, false);
							object.scheduledTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
						} else object.scheduledTime = options.longs === String ? "0" : 0;
					}
					if (message.delay != null && message.hasOwnProperty("delay")) object.delay = message.delay;
					if (message.time != null && message.hasOwnProperty("time")) if (typeof message.time === "number") object.time = options.longs === String ? String(message.time) : message.time;
					else object.time = options.longs === String ? $util.Long.prototype.toString.call(message.time) : options.longs === Number ? new $util.LongBits(message.time.low >>> 0, message.time.high >>> 0).toNumber() : message.time;
					if (message.uncertainty != null && message.hasOwnProperty("uncertainty")) object.uncertainty = message.uncertainty;
					if (message.scheduledTime != null && message.hasOwnProperty("scheduledTime")) if (typeof message.scheduledTime === "number") object.scheduledTime = options.longs === String ? String(message.scheduledTime) : message.scheduledTime;
					else object.scheduledTime = options.longs === String ? $util.Long.prototype.toString.call(message.scheduledTime) : options.longs === Number ? new $util.LongBits(message.scheduledTime.low >>> 0, message.scheduledTime.high >>> 0).toNumber() : message.scheduledTime;
					return object;
				};
				/**
				* Converts this StopTimeEvent to JSON.
				* @function toJSON
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @instance
				* @returns {Object.<string,*>} JSON object
				*/
				StopTimeEvent.prototype.toJSON = function toJSON() {
					return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
				};
				/**
				* Gets the type url for StopTimeEvent
				* @function getTypeUrl
				* @memberof transit_realtime.TripUpdate.StopTimeEvent
				* @static
				* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
				* @returns {string} The type url
				*/
				StopTimeEvent.getTypeUrl = function getTypeUrl(prefix) {
					if (prefix === void 0) prefix = "type.googleapis.com";
					return prefix + "/transit_realtime.TripUpdate.StopTimeEvent";
				};
				return StopTimeEvent;
			})();
			TripUpdate.StopTimeUpdate = (function() {
				/**
				* Properties of a StopTimeUpdate.
				* @memberof transit_realtime.TripUpdate
				* @interface IStopTimeUpdate
				* @property {number|null} [stopSequence] StopTimeUpdate stopSequence
				* @property {string|null} [stopId] StopTimeUpdate stopId
				* @property {transit_realtime.TripUpdate.IStopTimeEvent|null} [arrival] StopTimeUpdate arrival
				* @property {transit_realtime.TripUpdate.IStopTimeEvent|null} [departure] StopTimeUpdate departure
				* @property {transit_realtime.VehiclePosition.OccupancyStatus|null} [departureOccupancyStatus] StopTimeUpdate departureOccupancyStatus
				* @property {transit_realtime.TripUpdate.StopTimeUpdate.ScheduleRelationship|null} [scheduleRelationship] StopTimeUpdate scheduleRelationship
				* @property {transit_realtime.TripUpdate.StopTimeUpdate.IStopTimeProperties|null} [stopTimeProperties] StopTimeUpdate stopTimeProperties
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				/**
				* Constructs a new StopTimeUpdate.
				* @memberof transit_realtime.TripUpdate
				* @classdesc Represents a StopTimeUpdate.
				* @implements IStopTimeUpdate
				* @constructor
				* @param {transit_realtime.TripUpdate.IStopTimeUpdate=} [properties] Properties to set
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				function StopTimeUpdate(properties) {
					if (properties) {
						for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
					}
				}
				/**
				* StopTimeUpdate stopSequence.
				* @member {number} stopSequence
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @instance
				*/
				StopTimeUpdate.prototype.stopSequence = 0;
				/**
				* StopTimeUpdate stopId.
				* @member {string} stopId
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @instance
				*/
				StopTimeUpdate.prototype.stopId = "";
				/**
				* StopTimeUpdate arrival.
				* @member {transit_realtime.TripUpdate.IStopTimeEvent|null|undefined} arrival
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @instance
				*/
				StopTimeUpdate.prototype.arrival = null;
				/**
				* StopTimeUpdate departure.
				* @member {transit_realtime.TripUpdate.IStopTimeEvent|null|undefined} departure
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @instance
				*/
				StopTimeUpdate.prototype.departure = null;
				/**
				* StopTimeUpdate departureOccupancyStatus.
				* @member {transit_realtime.VehiclePosition.OccupancyStatus} departureOccupancyStatus
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @instance
				*/
				StopTimeUpdate.prototype.departureOccupancyStatus = 0;
				/**
				* StopTimeUpdate scheduleRelationship.
				* @member {transit_realtime.TripUpdate.StopTimeUpdate.ScheduleRelationship} scheduleRelationship
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @instance
				*/
				StopTimeUpdate.prototype.scheduleRelationship = 0;
				/**
				* StopTimeUpdate stopTimeProperties.
				* @member {transit_realtime.TripUpdate.StopTimeUpdate.IStopTimeProperties|null|undefined} stopTimeProperties
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @instance
				*/
				StopTimeUpdate.prototype.stopTimeProperties = null;
				/**
				* Creates a new StopTimeUpdate instance using the specified properties.
				* @function create
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @static
				* @param {transit_realtime.TripUpdate.IStopTimeUpdate=} [properties] Properties to set
				* @returns {transit_realtime.TripUpdate.StopTimeUpdate} StopTimeUpdate instance
				*/
				StopTimeUpdate.create = function create(properties) {
					return new StopTimeUpdate(properties);
				};
				/**
				* Encodes the specified StopTimeUpdate message. Does not implicitly {@link transit_realtime.TripUpdate.StopTimeUpdate.verify|verify} messages.
				* @function encode
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @static
				* @param {transit_realtime.TripUpdate.IStopTimeUpdate} message StopTimeUpdate message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				StopTimeUpdate.encode = function encode(message, writer) {
					if (!writer) writer = $Writer.create();
					if (message.stopSequence != null && Object.hasOwnProperty.call(message, "stopSequence")) writer.uint32(8).uint32(message.stopSequence);
					if (message.arrival != null && Object.hasOwnProperty.call(message, "arrival")) $root.transit_realtime.TripUpdate.StopTimeEvent.encode(message.arrival, writer.uint32(18).fork()).ldelim();
					if (message.departure != null && Object.hasOwnProperty.call(message, "departure")) $root.transit_realtime.TripUpdate.StopTimeEvent.encode(message.departure, writer.uint32(26).fork()).ldelim();
					if (message.stopId != null && Object.hasOwnProperty.call(message, "stopId")) writer.uint32(34).string(message.stopId);
					if (message.scheduleRelationship != null && Object.hasOwnProperty.call(message, "scheduleRelationship")) writer.uint32(40).int32(message.scheduleRelationship);
					if (message.stopTimeProperties != null && Object.hasOwnProperty.call(message, "stopTimeProperties")) $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.encode(message.stopTimeProperties, writer.uint32(50).fork()).ldelim();
					if (message.departureOccupancyStatus != null && Object.hasOwnProperty.call(message, "departureOccupancyStatus")) writer.uint32(56).int32(message.departureOccupancyStatus);
					if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
					return writer;
				};
				/**
				* Encodes the specified StopTimeUpdate message, length delimited. Does not implicitly {@link transit_realtime.TripUpdate.StopTimeUpdate.verify|verify} messages.
				* @function encodeDelimited
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @static
				* @param {transit_realtime.TripUpdate.IStopTimeUpdate} message StopTimeUpdate message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				StopTimeUpdate.encodeDelimited = function encodeDelimited(message, writer) {
					return this.encode(message, writer).ldelim();
				};
				/**
				* Decodes a StopTimeUpdate message from the specified reader or buffer.
				* @function decode
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @param {number} [length] Message length if known beforehand
				* @returns {transit_realtime.TripUpdate.StopTimeUpdate} StopTimeUpdate
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				StopTimeUpdate.decode = function decode(reader, length, _end, _depth, _target) {
					if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
					if (_depth === void 0) _depth = 0;
					if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
					var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TripUpdate.StopTimeUpdate();
					while (reader.pos < end) {
						var start = reader.pos;
						var tag = reader.tag();
						if (tag === _end) {
							_end = void 0;
							break;
						}
						var wireType = tag & 7;
						switch (tag >>>= 3) {
							case 1:
								if (wireType !== 0) break;
								message.stopSequence = reader.uint32();
								continue;
							case 4:
								if (wireType !== 2) break;
								message.stopId = reader.string();
								continue;
							case 2:
								if (wireType !== 2) break;
								message.arrival = $root.transit_realtime.TripUpdate.StopTimeEvent.decode(reader, reader.uint32(), void 0, _depth + 1, message.arrival);
								continue;
							case 3:
								if (wireType !== 2) break;
								message.departure = $root.transit_realtime.TripUpdate.StopTimeEvent.decode(reader, reader.uint32(), void 0, _depth + 1, message.departure);
								continue;
							case 7:
								if (wireType !== 0) break;
								message.departureOccupancyStatus = reader.int32();
								continue;
							case 5:
								if (wireType !== 0) break;
								message.scheduleRelationship = reader.int32();
								continue;
							case 6:
								if (wireType !== 2) break;
								message.stopTimeProperties = $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.decode(reader, reader.uint32(), void 0, _depth + 1, message.stopTimeProperties);
								continue;
						}
						reader.skipType(wireType, _depth, tag);
						$util.makeProp(message, "$unknowns", false);
						(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
					}
					if (_end !== void 0) throw Error("missing end group");
					return message;
				};
				/**
				* Decodes a StopTimeUpdate message from the specified reader or buffer, length delimited.
				* @function decodeDelimited
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @returns {transit_realtime.TripUpdate.StopTimeUpdate} StopTimeUpdate
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				StopTimeUpdate.decodeDelimited = function decodeDelimited(reader) {
					if (!(reader instanceof $Reader)) reader = new $Reader(reader);
					return this.decode(reader, reader.uint32());
				};
				/**
				* Verifies a StopTimeUpdate message.
				* @function verify
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @static
				* @param {Object.<string,*>} message Plain object to verify
				* @returns {string|null} `null` if valid, otherwise the reason why it is not
				*/
				StopTimeUpdate.verify = function verify(message, _depth) {
					if (typeof message !== "object" || message === null) return "object expected";
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) return "max depth exceeded";
					if (message.stopSequence != null && message.hasOwnProperty("stopSequence")) {
						if (!$util.isInteger(message.stopSequence)) return "stopSequence: integer expected";
					}
					if (message.stopId != null && message.hasOwnProperty("stopId")) {
						if (!$util.isString(message.stopId)) return "stopId: string expected";
					}
					if (message.arrival != null && message.hasOwnProperty("arrival")) {
						var error = $root.transit_realtime.TripUpdate.StopTimeEvent.verify(message.arrival, _depth + 1);
						if (error) return "arrival." + error;
					}
					if (message.departure != null && message.hasOwnProperty("departure")) {
						var error = $root.transit_realtime.TripUpdate.StopTimeEvent.verify(message.departure, _depth + 1);
						if (error) return "departure." + error;
					}
					if (message.departureOccupancyStatus != null && message.hasOwnProperty("departureOccupancyStatus")) switch (message.departureOccupancyStatus) {
						default: return "departureOccupancyStatus: enum value expected";
						case 0:
						case 1:
						case 2:
						case 3:
						case 4:
						case 5:
						case 6:
						case 7:
						case 8:
					}
					if (message.scheduleRelationship != null && message.hasOwnProperty("scheduleRelationship")) switch (message.scheduleRelationship) {
						default: return "scheduleRelationship: enum value expected";
						case 0:
						case 1:
						case 2:
						case 3:
					}
					if (message.stopTimeProperties != null && message.hasOwnProperty("stopTimeProperties")) {
						var error = $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.verify(message.stopTimeProperties, _depth + 1);
						if (error) return "stopTimeProperties." + error;
					}
					return null;
				};
				/**
				* Creates a StopTimeUpdate message from a plain object. Also converts values to their respective internal types.
				* @function fromObject
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @static
				* @param {Object.<string,*>} object Plain object
				* @returns {transit_realtime.TripUpdate.StopTimeUpdate} StopTimeUpdate
				*/
				StopTimeUpdate.fromObject = function fromObject(object, _depth) {
					if (object instanceof $root.transit_realtime.TripUpdate.StopTimeUpdate) return object;
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
					var message = new $root.transit_realtime.TripUpdate.StopTimeUpdate();
					if (object.stopSequence != null) message.stopSequence = object.stopSequence >>> 0;
					if (object.stopId != null) message.stopId = String(object.stopId);
					if (object.arrival != null) {
						if (typeof object.arrival !== "object") throw TypeError(".transit_realtime.TripUpdate.StopTimeUpdate.arrival: object expected");
						message.arrival = $root.transit_realtime.TripUpdate.StopTimeEvent.fromObject(object.arrival, _depth + 1);
					}
					if (object.departure != null) {
						if (typeof object.departure !== "object") throw TypeError(".transit_realtime.TripUpdate.StopTimeUpdate.departure: object expected");
						message.departure = $root.transit_realtime.TripUpdate.StopTimeEvent.fromObject(object.departure, _depth + 1);
					}
					switch (object.departureOccupancyStatus) {
						default:
							if (typeof object.departureOccupancyStatus === "number") {
								message.departureOccupancyStatus = object.departureOccupancyStatus;
								break;
							}
							break;
						case "EMPTY":
						case 0:
							message.departureOccupancyStatus = 0;
							break;
						case "MANY_SEATS_AVAILABLE":
						case 1:
							message.departureOccupancyStatus = 1;
							break;
						case "FEW_SEATS_AVAILABLE":
						case 2:
							message.departureOccupancyStatus = 2;
							break;
						case "STANDING_ROOM_ONLY":
						case 3:
							message.departureOccupancyStatus = 3;
							break;
						case "CRUSHED_STANDING_ROOM_ONLY":
						case 4:
							message.departureOccupancyStatus = 4;
							break;
						case "FULL":
						case 5:
							message.departureOccupancyStatus = 5;
							break;
						case "NOT_ACCEPTING_PASSENGERS":
						case 6:
							message.departureOccupancyStatus = 6;
							break;
						case "NO_DATA_AVAILABLE":
						case 7:
							message.departureOccupancyStatus = 7;
							break;
						case "NOT_BOARDABLE":
						case 8: message.departureOccupancyStatus = 8;
					}
					switch (object.scheduleRelationship) {
						default:
							if (typeof object.scheduleRelationship === "number") {
								message.scheduleRelationship = object.scheduleRelationship;
								break;
							}
							break;
						case "SCHEDULED":
						case 0:
							message.scheduleRelationship = 0;
							break;
						case "SKIPPED":
						case 1:
							message.scheduleRelationship = 1;
							break;
						case "NO_DATA":
						case 2:
							message.scheduleRelationship = 2;
							break;
						case "UNSCHEDULED":
						case 3: message.scheduleRelationship = 3;
					}
					if (object.stopTimeProperties != null) {
						if (typeof object.stopTimeProperties !== "object") throw TypeError(".transit_realtime.TripUpdate.StopTimeUpdate.stopTimeProperties: object expected");
						message.stopTimeProperties = $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.fromObject(object.stopTimeProperties, _depth + 1);
					}
					return message;
				};
				/**
				* Creates a plain object from a StopTimeUpdate message. Also converts values to other types if specified.
				* @function toObject
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @static
				* @param {transit_realtime.TripUpdate.StopTimeUpdate} message StopTimeUpdate
				* @param {$protobuf.IConversionOptions} [options] Conversion options
				* @returns {Object.<string,*>} Plain object
				*/
				StopTimeUpdate.toObject = function toObject(message, options) {
					if (!options) options = {};
					var object = {};
					if (options.defaults) {
						object.stopSequence = 0;
						object.arrival = null;
						object.departure = null;
						object.stopId = "";
						object.scheduleRelationship = options.enums === String ? "SCHEDULED" : 0;
						object.stopTimeProperties = null;
						object.departureOccupancyStatus = options.enums === String ? "EMPTY" : 0;
					}
					if (message.stopSequence != null && message.hasOwnProperty("stopSequence")) object.stopSequence = message.stopSequence;
					if (message.arrival != null && message.hasOwnProperty("arrival")) object.arrival = $root.transit_realtime.TripUpdate.StopTimeEvent.toObject(message.arrival, options);
					if (message.departure != null && message.hasOwnProperty("departure")) object.departure = $root.transit_realtime.TripUpdate.StopTimeEvent.toObject(message.departure, options);
					if (message.stopId != null && message.hasOwnProperty("stopId")) object.stopId = message.stopId;
					if (message.scheduleRelationship != null && message.hasOwnProperty("scheduleRelationship")) object.scheduleRelationship = options.enums === String ? $root.transit_realtime.TripUpdate.StopTimeUpdate.ScheduleRelationship[message.scheduleRelationship] === void 0 ? message.scheduleRelationship : $root.transit_realtime.TripUpdate.StopTimeUpdate.ScheduleRelationship[message.scheduleRelationship] : message.scheduleRelationship;
					if (message.stopTimeProperties != null && message.hasOwnProperty("stopTimeProperties")) object.stopTimeProperties = $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.toObject(message.stopTimeProperties, options);
					if (message.departureOccupancyStatus != null && message.hasOwnProperty("departureOccupancyStatus")) object.departureOccupancyStatus = options.enums === String ? $root.transit_realtime.VehiclePosition.OccupancyStatus[message.departureOccupancyStatus] === void 0 ? message.departureOccupancyStatus : $root.transit_realtime.VehiclePosition.OccupancyStatus[message.departureOccupancyStatus] : message.departureOccupancyStatus;
					return object;
				};
				/**
				* Converts this StopTimeUpdate to JSON.
				* @function toJSON
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @instance
				* @returns {Object.<string,*>} JSON object
				*/
				StopTimeUpdate.prototype.toJSON = function toJSON() {
					return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
				};
				/**
				* Gets the type url for StopTimeUpdate
				* @function getTypeUrl
				* @memberof transit_realtime.TripUpdate.StopTimeUpdate
				* @static
				* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
				* @returns {string} The type url
				*/
				StopTimeUpdate.getTypeUrl = function getTypeUrl(prefix) {
					if (prefix === void 0) prefix = "type.googleapis.com";
					return prefix + "/transit_realtime.TripUpdate.StopTimeUpdate";
				};
				/**
				* ScheduleRelationship enum.
				* @name transit_realtime.TripUpdate.StopTimeUpdate.ScheduleRelationship
				* @enum {number}
				* @property {number} SCHEDULED=0 SCHEDULED value
				* @property {number} SKIPPED=1 SKIPPED value
				* @property {number} NO_DATA=2 NO_DATA value
				* @property {number} UNSCHEDULED=3 UNSCHEDULED value
				*/
				StopTimeUpdate.ScheduleRelationship = (function() {
					var valuesById = {}, values = Object.create(valuesById);
					values[valuesById[0] = "SCHEDULED"] = 0;
					values[valuesById[1] = "SKIPPED"] = 1;
					values[valuesById[2] = "NO_DATA"] = 2;
					values[valuesById[3] = "UNSCHEDULED"] = 3;
					return values;
				})();
				StopTimeUpdate.StopTimeProperties = (function() {
					/**
					* Properties of a StopTimeProperties.
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate
					* @interface IStopTimeProperties
					* @property {string|null} [assignedStopId] StopTimeProperties assignedStopId
					* @property {string|null} [stopHeadsign] StopTimeProperties stopHeadsign
					* @property {transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.DropOffPickupType|null} [pickupType] StopTimeProperties pickupType
					* @property {transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.DropOffPickupType|null} [dropOffType] StopTimeProperties dropOffType
					* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
					*/
					/**
					* Constructs a new StopTimeProperties.
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate
					* @classdesc Represents a StopTimeProperties.
					* @implements IStopTimeProperties
					* @constructor
					* @param {transit_realtime.TripUpdate.StopTimeUpdate.IStopTimeProperties=} [properties] Properties to set
					* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
					*/
					function StopTimeProperties(properties) {
						if (properties) {
							for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
						}
					}
					/**
					* StopTimeProperties assignedStopId.
					* @member {string} assignedStopId
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @instance
					*/
					StopTimeProperties.prototype.assignedStopId = "";
					/**
					* StopTimeProperties stopHeadsign.
					* @member {string} stopHeadsign
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @instance
					*/
					StopTimeProperties.prototype.stopHeadsign = "";
					/**
					* StopTimeProperties pickupType.
					* @member {transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.DropOffPickupType} pickupType
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @instance
					*/
					StopTimeProperties.prototype.pickupType = 0;
					/**
					* StopTimeProperties dropOffType.
					* @member {transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.DropOffPickupType} dropOffType
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @instance
					*/
					StopTimeProperties.prototype.dropOffType = 0;
					/**
					* Creates a new StopTimeProperties instance using the specified properties.
					* @function create
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @static
					* @param {transit_realtime.TripUpdate.StopTimeUpdate.IStopTimeProperties=} [properties] Properties to set
					* @returns {transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties} StopTimeProperties instance
					*/
					StopTimeProperties.create = function create(properties) {
						return new StopTimeProperties(properties);
					};
					/**
					* Encodes the specified StopTimeProperties message. Does not implicitly {@link transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.verify|verify} messages.
					* @function encode
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @static
					* @param {transit_realtime.TripUpdate.StopTimeUpdate.IStopTimeProperties} message StopTimeProperties message or plain object to encode
					* @param {$protobuf.Writer} [writer] Writer to encode to
					* @returns {$protobuf.Writer} Writer
					*/
					StopTimeProperties.encode = function encode(message, writer) {
						if (!writer) writer = $Writer.create();
						if (message.assignedStopId != null && Object.hasOwnProperty.call(message, "assignedStopId")) writer.uint32(10).string(message.assignedStopId);
						if (message.stopHeadsign != null && Object.hasOwnProperty.call(message, "stopHeadsign")) writer.uint32(18).string(message.stopHeadsign);
						if (message.pickupType != null && Object.hasOwnProperty.call(message, "pickupType")) writer.uint32(24).int32(message.pickupType);
						if (message.dropOffType != null && Object.hasOwnProperty.call(message, "dropOffType")) writer.uint32(32).int32(message.dropOffType);
						if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
						return writer;
					};
					/**
					* Encodes the specified StopTimeProperties message, length delimited. Does not implicitly {@link transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.verify|verify} messages.
					* @function encodeDelimited
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @static
					* @param {transit_realtime.TripUpdate.StopTimeUpdate.IStopTimeProperties} message StopTimeProperties message or plain object to encode
					* @param {$protobuf.Writer} [writer] Writer to encode to
					* @returns {$protobuf.Writer} Writer
					*/
					StopTimeProperties.encodeDelimited = function encodeDelimited(message, writer) {
						return this.encode(message, writer).ldelim();
					};
					/**
					* Decodes a StopTimeProperties message from the specified reader or buffer.
					* @function decode
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @static
					* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
					* @param {number} [length] Message length if known beforehand
					* @returns {transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties} StopTimeProperties
					* @throws {Error} If the payload is not a reader or valid buffer
					* @throws {$protobuf.util.ProtocolError} If required fields are missing
					*/
					StopTimeProperties.decode = function decode(reader, length, _end, _depth, _target) {
						if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
						if (_depth === void 0) _depth = 0;
						if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
						var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties();
						while (reader.pos < end) {
							var start = reader.pos;
							var tag = reader.tag();
							if (tag === _end) {
								_end = void 0;
								break;
							}
							var wireType = tag & 7;
							switch (tag >>>= 3) {
								case 1:
									if (wireType !== 2) break;
									message.assignedStopId = reader.string();
									continue;
								case 2:
									if (wireType !== 2) break;
									message.stopHeadsign = reader.string();
									continue;
								case 3:
									if (wireType !== 0) break;
									message.pickupType = reader.int32();
									continue;
								case 4:
									if (wireType !== 0) break;
									message.dropOffType = reader.int32();
									continue;
							}
							reader.skipType(wireType, _depth, tag);
							$util.makeProp(message, "$unknowns", false);
							(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
						}
						if (_end !== void 0) throw Error("missing end group");
						return message;
					};
					/**
					* Decodes a StopTimeProperties message from the specified reader or buffer, length delimited.
					* @function decodeDelimited
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @static
					* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
					* @returns {transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties} StopTimeProperties
					* @throws {Error} If the payload is not a reader or valid buffer
					* @throws {$protobuf.util.ProtocolError} If required fields are missing
					*/
					StopTimeProperties.decodeDelimited = function decodeDelimited(reader) {
						if (!(reader instanceof $Reader)) reader = new $Reader(reader);
						return this.decode(reader, reader.uint32());
					};
					/**
					* Verifies a StopTimeProperties message.
					* @function verify
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @static
					* @param {Object.<string,*>} message Plain object to verify
					* @returns {string|null} `null` if valid, otherwise the reason why it is not
					*/
					StopTimeProperties.verify = function verify(message, _depth) {
						if (typeof message !== "object" || message === null) return "object expected";
						if (_depth === void 0) _depth = 0;
						if (_depth > $util.recursionLimit) return "max depth exceeded";
						if (message.assignedStopId != null && message.hasOwnProperty("assignedStopId")) {
							if (!$util.isString(message.assignedStopId)) return "assignedStopId: string expected";
						}
						if (message.stopHeadsign != null && message.hasOwnProperty("stopHeadsign")) {
							if (!$util.isString(message.stopHeadsign)) return "stopHeadsign: string expected";
						}
						if (message.pickupType != null && message.hasOwnProperty("pickupType")) switch (message.pickupType) {
							default: return "pickupType: enum value expected";
							case 0:
							case 1:
							case 2:
							case 3:
						}
						if (message.dropOffType != null && message.hasOwnProperty("dropOffType")) switch (message.dropOffType) {
							default: return "dropOffType: enum value expected";
							case 0:
							case 1:
							case 2:
							case 3:
						}
						return null;
					};
					/**
					* Creates a StopTimeProperties message from a plain object. Also converts values to their respective internal types.
					* @function fromObject
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @static
					* @param {Object.<string,*>} object Plain object
					* @returns {transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties} StopTimeProperties
					*/
					StopTimeProperties.fromObject = function fromObject(object, _depth) {
						if (object instanceof $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties) return object;
						if (_depth === void 0) _depth = 0;
						if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
						var message = new $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties();
						if (object.assignedStopId != null) message.assignedStopId = String(object.assignedStopId);
						if (object.stopHeadsign != null) message.stopHeadsign = String(object.stopHeadsign);
						switch (object.pickupType) {
							default:
								if (typeof object.pickupType === "number") {
									message.pickupType = object.pickupType;
									break;
								}
								break;
							case "REGULAR":
							case 0:
								message.pickupType = 0;
								break;
							case "NONE":
							case 1:
								message.pickupType = 1;
								break;
							case "PHONE_AGENCY":
							case 2:
								message.pickupType = 2;
								break;
							case "COORDINATE_WITH_DRIVER":
							case 3: message.pickupType = 3;
						}
						switch (object.dropOffType) {
							default:
								if (typeof object.dropOffType === "number") {
									message.dropOffType = object.dropOffType;
									break;
								}
								break;
							case "REGULAR":
							case 0:
								message.dropOffType = 0;
								break;
							case "NONE":
							case 1:
								message.dropOffType = 1;
								break;
							case "PHONE_AGENCY":
							case 2:
								message.dropOffType = 2;
								break;
							case "COORDINATE_WITH_DRIVER":
							case 3: message.dropOffType = 3;
						}
						return message;
					};
					/**
					* Creates a plain object from a StopTimeProperties message. Also converts values to other types if specified.
					* @function toObject
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @static
					* @param {transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties} message StopTimeProperties
					* @param {$protobuf.IConversionOptions} [options] Conversion options
					* @returns {Object.<string,*>} Plain object
					*/
					StopTimeProperties.toObject = function toObject(message, options) {
						if (!options) options = {};
						var object = {};
						if (options.defaults) {
							object.assignedStopId = "";
							object.stopHeadsign = "";
							object.pickupType = options.enums === String ? "REGULAR" : 0;
							object.dropOffType = options.enums === String ? "REGULAR" : 0;
						}
						if (message.assignedStopId != null && message.hasOwnProperty("assignedStopId")) object.assignedStopId = message.assignedStopId;
						if (message.stopHeadsign != null && message.hasOwnProperty("stopHeadsign")) object.stopHeadsign = message.stopHeadsign;
						if (message.pickupType != null && message.hasOwnProperty("pickupType")) object.pickupType = options.enums === String ? $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.DropOffPickupType[message.pickupType] === void 0 ? message.pickupType : $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.DropOffPickupType[message.pickupType] : message.pickupType;
						if (message.dropOffType != null && message.hasOwnProperty("dropOffType")) object.dropOffType = options.enums === String ? $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.DropOffPickupType[message.dropOffType] === void 0 ? message.dropOffType : $root.transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.DropOffPickupType[message.dropOffType] : message.dropOffType;
						return object;
					};
					/**
					* Converts this StopTimeProperties to JSON.
					* @function toJSON
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @instance
					* @returns {Object.<string,*>} JSON object
					*/
					StopTimeProperties.prototype.toJSON = function toJSON() {
						return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
					};
					/**
					* Gets the type url for StopTimeProperties
					* @function getTypeUrl
					* @memberof transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties
					* @static
					* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
					* @returns {string} The type url
					*/
					StopTimeProperties.getTypeUrl = function getTypeUrl(prefix) {
						if (prefix === void 0) prefix = "type.googleapis.com";
						return prefix + "/transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties";
					};
					/**
					* DropOffPickupType enum.
					* @name transit_realtime.TripUpdate.StopTimeUpdate.StopTimeProperties.DropOffPickupType
					* @enum {number}
					* @property {number} REGULAR=0 REGULAR value
					* @property {number} NONE=1 NONE value
					* @property {number} PHONE_AGENCY=2 PHONE_AGENCY value
					* @property {number} COORDINATE_WITH_DRIVER=3 COORDINATE_WITH_DRIVER value
					*/
					StopTimeProperties.DropOffPickupType = (function() {
						var valuesById = {}, values = Object.create(valuesById);
						values[valuesById[0] = "REGULAR"] = 0;
						values[valuesById[1] = "NONE"] = 1;
						values[valuesById[2] = "PHONE_AGENCY"] = 2;
						values[valuesById[3] = "COORDINATE_WITH_DRIVER"] = 3;
						return values;
					})();
					return StopTimeProperties;
				})();
				return StopTimeUpdate;
			})();
			TripUpdate.TripProperties = (function() {
				/**
				* Properties of a TripProperties.
				* @memberof transit_realtime.TripUpdate
				* @interface ITripProperties
				* @property {string|null} [tripId] TripProperties tripId
				* @property {string|null} [startDate] TripProperties startDate
				* @property {string|null} [startTime] TripProperties startTime
				* @property {string|null} [shapeId] TripProperties shapeId
				* @property {string|null} [tripHeadsign] TripProperties tripHeadsign
				* @property {string|null} [tripShortName] TripProperties tripShortName
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				/**
				* Constructs a new TripProperties.
				* @memberof transit_realtime.TripUpdate
				* @classdesc Represents a TripProperties.
				* @implements ITripProperties
				* @constructor
				* @param {transit_realtime.TripUpdate.ITripProperties=} [properties] Properties to set
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				function TripProperties(properties) {
					if (properties) {
						for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
					}
				}
				/**
				* TripProperties tripId.
				* @member {string} tripId
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @instance
				*/
				TripProperties.prototype.tripId = "";
				/**
				* TripProperties startDate.
				* @member {string} startDate
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @instance
				*/
				TripProperties.prototype.startDate = "";
				/**
				* TripProperties startTime.
				* @member {string} startTime
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @instance
				*/
				TripProperties.prototype.startTime = "";
				/**
				* TripProperties shapeId.
				* @member {string} shapeId
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @instance
				*/
				TripProperties.prototype.shapeId = "";
				/**
				* TripProperties tripHeadsign.
				* @member {string} tripHeadsign
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @instance
				*/
				TripProperties.prototype.tripHeadsign = "";
				/**
				* TripProperties tripShortName.
				* @member {string} tripShortName
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @instance
				*/
				TripProperties.prototype.tripShortName = "";
				/**
				* Creates a new TripProperties instance using the specified properties.
				* @function create
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @static
				* @param {transit_realtime.TripUpdate.ITripProperties=} [properties] Properties to set
				* @returns {transit_realtime.TripUpdate.TripProperties} TripProperties instance
				*/
				TripProperties.create = function create(properties) {
					return new TripProperties(properties);
				};
				/**
				* Encodes the specified TripProperties message. Does not implicitly {@link transit_realtime.TripUpdate.TripProperties.verify|verify} messages.
				* @function encode
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @static
				* @param {transit_realtime.TripUpdate.ITripProperties} message TripProperties message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				TripProperties.encode = function encode(message, writer) {
					if (!writer) writer = $Writer.create();
					if (message.tripId != null && Object.hasOwnProperty.call(message, "tripId")) writer.uint32(10).string(message.tripId);
					if (message.startDate != null && Object.hasOwnProperty.call(message, "startDate")) writer.uint32(18).string(message.startDate);
					if (message.startTime != null && Object.hasOwnProperty.call(message, "startTime")) writer.uint32(26).string(message.startTime);
					if (message.shapeId != null && Object.hasOwnProperty.call(message, "shapeId")) writer.uint32(34).string(message.shapeId);
					if (message.tripHeadsign != null && Object.hasOwnProperty.call(message, "tripHeadsign")) writer.uint32(42).string(message.tripHeadsign);
					if (message.tripShortName != null && Object.hasOwnProperty.call(message, "tripShortName")) writer.uint32(50).string(message.tripShortName);
					if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
					return writer;
				};
				/**
				* Encodes the specified TripProperties message, length delimited. Does not implicitly {@link transit_realtime.TripUpdate.TripProperties.verify|verify} messages.
				* @function encodeDelimited
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @static
				* @param {transit_realtime.TripUpdate.ITripProperties} message TripProperties message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				TripProperties.encodeDelimited = function encodeDelimited(message, writer) {
					return this.encode(message, writer).ldelim();
				};
				/**
				* Decodes a TripProperties message from the specified reader or buffer.
				* @function decode
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @param {number} [length] Message length if known beforehand
				* @returns {transit_realtime.TripUpdate.TripProperties} TripProperties
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				TripProperties.decode = function decode(reader, length, _end, _depth, _target) {
					if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
					if (_depth === void 0) _depth = 0;
					if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
					var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TripUpdate.TripProperties();
					while (reader.pos < end) {
						var start = reader.pos;
						var tag = reader.tag();
						if (tag === _end) {
							_end = void 0;
							break;
						}
						var wireType = tag & 7;
						switch (tag >>>= 3) {
							case 1:
								if (wireType !== 2) break;
								message.tripId = reader.string();
								continue;
							case 2:
								if (wireType !== 2) break;
								message.startDate = reader.string();
								continue;
							case 3:
								if (wireType !== 2) break;
								message.startTime = reader.string();
								continue;
							case 4:
								if (wireType !== 2) break;
								message.shapeId = reader.string();
								continue;
							case 5:
								if (wireType !== 2) break;
								message.tripHeadsign = reader.string();
								continue;
							case 6:
								if (wireType !== 2) break;
								message.tripShortName = reader.string();
								continue;
						}
						reader.skipType(wireType, _depth, tag);
						$util.makeProp(message, "$unknowns", false);
						(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
					}
					if (_end !== void 0) throw Error("missing end group");
					return message;
				};
				/**
				* Decodes a TripProperties message from the specified reader or buffer, length delimited.
				* @function decodeDelimited
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @returns {transit_realtime.TripUpdate.TripProperties} TripProperties
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				TripProperties.decodeDelimited = function decodeDelimited(reader) {
					if (!(reader instanceof $Reader)) reader = new $Reader(reader);
					return this.decode(reader, reader.uint32());
				};
				/**
				* Verifies a TripProperties message.
				* @function verify
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @static
				* @param {Object.<string,*>} message Plain object to verify
				* @returns {string|null} `null` if valid, otherwise the reason why it is not
				*/
				TripProperties.verify = function verify(message, _depth) {
					if (typeof message !== "object" || message === null) return "object expected";
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) return "max depth exceeded";
					if (message.tripId != null && message.hasOwnProperty("tripId")) {
						if (!$util.isString(message.tripId)) return "tripId: string expected";
					}
					if (message.startDate != null && message.hasOwnProperty("startDate")) {
						if (!$util.isString(message.startDate)) return "startDate: string expected";
					}
					if (message.startTime != null && message.hasOwnProperty("startTime")) {
						if (!$util.isString(message.startTime)) return "startTime: string expected";
					}
					if (message.shapeId != null && message.hasOwnProperty("shapeId")) {
						if (!$util.isString(message.shapeId)) return "shapeId: string expected";
					}
					if (message.tripHeadsign != null && message.hasOwnProperty("tripHeadsign")) {
						if (!$util.isString(message.tripHeadsign)) return "tripHeadsign: string expected";
					}
					if (message.tripShortName != null && message.hasOwnProperty("tripShortName")) {
						if (!$util.isString(message.tripShortName)) return "tripShortName: string expected";
					}
					return null;
				};
				/**
				* Creates a TripProperties message from a plain object. Also converts values to their respective internal types.
				* @function fromObject
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @static
				* @param {Object.<string,*>} object Plain object
				* @returns {transit_realtime.TripUpdate.TripProperties} TripProperties
				*/
				TripProperties.fromObject = function fromObject(object, _depth) {
					if (object instanceof $root.transit_realtime.TripUpdate.TripProperties) return object;
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
					var message = new $root.transit_realtime.TripUpdate.TripProperties();
					if (object.tripId != null) message.tripId = String(object.tripId);
					if (object.startDate != null) message.startDate = String(object.startDate);
					if (object.startTime != null) message.startTime = String(object.startTime);
					if (object.shapeId != null) message.shapeId = String(object.shapeId);
					if (object.tripHeadsign != null) message.tripHeadsign = String(object.tripHeadsign);
					if (object.tripShortName != null) message.tripShortName = String(object.tripShortName);
					return message;
				};
				/**
				* Creates a plain object from a TripProperties message. Also converts values to other types if specified.
				* @function toObject
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @static
				* @param {transit_realtime.TripUpdate.TripProperties} message TripProperties
				* @param {$protobuf.IConversionOptions} [options] Conversion options
				* @returns {Object.<string,*>} Plain object
				*/
				TripProperties.toObject = function toObject(message, options) {
					if (!options) options = {};
					var object = {};
					if (options.defaults) {
						object.tripId = "";
						object.startDate = "";
						object.startTime = "";
						object.shapeId = "";
						object.tripHeadsign = "";
						object.tripShortName = "";
					}
					if (message.tripId != null && message.hasOwnProperty("tripId")) object.tripId = message.tripId;
					if (message.startDate != null && message.hasOwnProperty("startDate")) object.startDate = message.startDate;
					if (message.startTime != null && message.hasOwnProperty("startTime")) object.startTime = message.startTime;
					if (message.shapeId != null && message.hasOwnProperty("shapeId")) object.shapeId = message.shapeId;
					if (message.tripHeadsign != null && message.hasOwnProperty("tripHeadsign")) object.tripHeadsign = message.tripHeadsign;
					if (message.tripShortName != null && message.hasOwnProperty("tripShortName")) object.tripShortName = message.tripShortName;
					return object;
				};
				/**
				* Converts this TripProperties to JSON.
				* @function toJSON
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @instance
				* @returns {Object.<string,*>} JSON object
				*/
				TripProperties.prototype.toJSON = function toJSON() {
					return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
				};
				/**
				* Gets the type url for TripProperties
				* @function getTypeUrl
				* @memberof transit_realtime.TripUpdate.TripProperties
				* @static
				* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
				* @returns {string} The type url
				*/
				TripProperties.getTypeUrl = function getTypeUrl(prefix) {
					if (prefix === void 0) prefix = "type.googleapis.com";
					return prefix + "/transit_realtime.TripUpdate.TripProperties";
				};
				return TripProperties;
			})();
			return TripUpdate;
		})();
		transit_realtime.VehiclePosition = (function() {
			/**
			* Properties of a VehiclePosition.
			* @memberof transit_realtime
			* @interface IVehiclePosition
			* @property {transit_realtime.ITripDescriptor|null} [trip] VehiclePosition trip
			* @property {transit_realtime.IVehicleDescriptor|null} [vehicle] VehiclePosition vehicle
			* @property {transit_realtime.IPosition|null} [position] VehiclePosition position
			* @property {number|null} [currentStopSequence] VehiclePosition currentStopSequence
			* @property {string|null} [stopId] VehiclePosition stopId
			* @property {transit_realtime.VehiclePosition.VehicleStopStatus|null} [currentStatus] VehiclePosition currentStatus
			* @property {number|Long|null} [timestamp] VehiclePosition timestamp
			* @property {transit_realtime.VehiclePosition.CongestionLevel|null} [congestionLevel] VehiclePosition congestionLevel
			* @property {transit_realtime.VehiclePosition.OccupancyStatus|null} [occupancyStatus] VehiclePosition occupancyStatus
			* @property {number|null} [occupancyPercentage] VehiclePosition occupancyPercentage
			* @property {Array.<transit_realtime.VehiclePosition.ICarriageDetails>|null} [multiCarriageDetails] VehiclePosition multiCarriageDetails
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new VehiclePosition.
			* @memberof transit_realtime
			* @classdesc Represents a VehiclePosition.
			* @implements IVehiclePosition
			* @constructor
			* @param {transit_realtime.IVehiclePosition=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function VehiclePosition(properties) {
				this.multiCarriageDetails = [];
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* VehiclePosition trip.
			* @member {transit_realtime.ITripDescriptor|null|undefined} trip
			* @memberof transit_realtime.VehiclePosition
			* @instance
			*/
			VehiclePosition.prototype.trip = null;
			/**
			* VehiclePosition vehicle.
			* @member {transit_realtime.IVehicleDescriptor|null|undefined} vehicle
			* @memberof transit_realtime.VehiclePosition
			* @instance
			*/
			VehiclePosition.prototype.vehicle = null;
			/**
			* VehiclePosition position.
			* @member {transit_realtime.IPosition|null|undefined} position
			* @memberof transit_realtime.VehiclePosition
			* @instance
			*/
			VehiclePosition.prototype.position = null;
			/**
			* VehiclePosition currentStopSequence.
			* @member {number} currentStopSequence
			* @memberof transit_realtime.VehiclePosition
			* @instance
			*/
			VehiclePosition.prototype.currentStopSequence = 0;
			/**
			* VehiclePosition stopId.
			* @member {string} stopId
			* @memberof transit_realtime.VehiclePosition
			* @instance
			*/
			VehiclePosition.prototype.stopId = "";
			/**
			* VehiclePosition currentStatus.
			* @member {transit_realtime.VehiclePosition.VehicleStopStatus} currentStatus
			* @memberof transit_realtime.VehiclePosition
			* @instance
			*/
			VehiclePosition.prototype.currentStatus = 2;
			/**
			* VehiclePosition timestamp.
			* @member {number|Long} timestamp
			* @memberof transit_realtime.VehiclePosition
			* @instance
			*/
			VehiclePosition.prototype.timestamp = $util.Long ? $util.Long.fromBits(0, 0, true) : 0;
			/**
			* VehiclePosition congestionLevel.
			* @member {transit_realtime.VehiclePosition.CongestionLevel} congestionLevel
			* @memberof transit_realtime.VehiclePosition
			* @instance
			*/
			VehiclePosition.prototype.congestionLevel = 0;
			/**
			* VehiclePosition occupancyStatus.
			* @member {transit_realtime.VehiclePosition.OccupancyStatus} occupancyStatus
			* @memberof transit_realtime.VehiclePosition
			* @instance
			*/
			VehiclePosition.prototype.occupancyStatus = 0;
			/**
			* VehiclePosition occupancyPercentage.
			* @member {number} occupancyPercentage
			* @memberof transit_realtime.VehiclePosition
			* @instance
			*/
			VehiclePosition.prototype.occupancyPercentage = 0;
			/**
			* VehiclePosition multiCarriageDetails.
			* @member {Array.<transit_realtime.VehiclePosition.ICarriageDetails>} multiCarriageDetails
			* @memberof transit_realtime.VehiclePosition
			* @instance
			*/
			VehiclePosition.prototype.multiCarriageDetails = $util.emptyArray;
			/**
			* Creates a new VehiclePosition instance using the specified properties.
			* @function create
			* @memberof transit_realtime.VehiclePosition
			* @static
			* @param {transit_realtime.IVehiclePosition=} [properties] Properties to set
			* @returns {transit_realtime.VehiclePosition} VehiclePosition instance
			*/
			VehiclePosition.create = function create(properties) {
				return new VehiclePosition(properties);
			};
			/**
			* Encodes the specified VehiclePosition message. Does not implicitly {@link transit_realtime.VehiclePosition.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.VehiclePosition
			* @static
			* @param {transit_realtime.IVehiclePosition} message VehiclePosition message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			VehiclePosition.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.trip != null && Object.hasOwnProperty.call(message, "trip")) $root.transit_realtime.TripDescriptor.encode(message.trip, writer.uint32(10).fork()).ldelim();
				if (message.position != null && Object.hasOwnProperty.call(message, "position")) $root.transit_realtime.Position.encode(message.position, writer.uint32(18).fork()).ldelim();
				if (message.currentStopSequence != null && Object.hasOwnProperty.call(message, "currentStopSequence")) writer.uint32(24).uint32(message.currentStopSequence);
				if (message.currentStatus != null && Object.hasOwnProperty.call(message, "currentStatus")) writer.uint32(32).int32(message.currentStatus);
				if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp")) writer.uint32(40).uint64(message.timestamp);
				if (message.congestionLevel != null && Object.hasOwnProperty.call(message, "congestionLevel")) writer.uint32(48).int32(message.congestionLevel);
				if (message.stopId != null && Object.hasOwnProperty.call(message, "stopId")) writer.uint32(58).string(message.stopId);
				if (message.vehicle != null && Object.hasOwnProperty.call(message, "vehicle")) $root.transit_realtime.VehicleDescriptor.encode(message.vehicle, writer.uint32(66).fork()).ldelim();
				if (message.occupancyStatus != null && Object.hasOwnProperty.call(message, "occupancyStatus")) writer.uint32(72).int32(message.occupancyStatus);
				if (message.occupancyPercentage != null && Object.hasOwnProperty.call(message, "occupancyPercentage")) writer.uint32(80).uint32(message.occupancyPercentage);
				if (message.multiCarriageDetails != null && message.multiCarriageDetails.length) for (var i = 0; i < message.multiCarriageDetails.length; ++i) $root.transit_realtime.VehiclePosition.CarriageDetails.encode(message.multiCarriageDetails[i], writer.uint32(90).fork()).ldelim();
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified VehiclePosition message, length delimited. Does not implicitly {@link transit_realtime.VehiclePosition.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.VehiclePosition
			* @static
			* @param {transit_realtime.IVehiclePosition} message VehiclePosition message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			VehiclePosition.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a VehiclePosition message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.VehiclePosition
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.VehiclePosition} VehiclePosition
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			VehiclePosition.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.VehiclePosition();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							message.trip = $root.transit_realtime.TripDescriptor.decode(reader, reader.uint32(), void 0, _depth + 1, message.trip);
							continue;
						case 8:
							if (wireType !== 2) break;
							message.vehicle = $root.transit_realtime.VehicleDescriptor.decode(reader, reader.uint32(), void 0, _depth + 1, message.vehicle);
							continue;
						case 2:
							if (wireType !== 2) break;
							message.position = $root.transit_realtime.Position.decode(reader, reader.uint32(), void 0, _depth + 1, message.position);
							continue;
						case 3:
							if (wireType !== 0) break;
							message.currentStopSequence = reader.uint32();
							continue;
						case 7:
							if (wireType !== 2) break;
							message.stopId = reader.string();
							continue;
						case 4:
							if (wireType !== 0) break;
							message.currentStatus = reader.int32();
							continue;
						case 5:
							if (wireType !== 0) break;
							message.timestamp = reader.uint64();
							continue;
						case 6:
							if (wireType !== 0) break;
							message.congestionLevel = reader.int32();
							continue;
						case 9:
							if (wireType !== 0) break;
							message.occupancyStatus = reader.int32();
							continue;
						case 10:
							if (wireType !== 0) break;
							message.occupancyPercentage = reader.uint32();
							continue;
						case 11:
							if (wireType !== 2) break;
							if (!(message.multiCarriageDetails && message.multiCarriageDetails.length)) message.multiCarriageDetails = [];
							message.multiCarriageDetails.push($root.transit_realtime.VehiclePosition.CarriageDetails.decode(reader, reader.uint32(), void 0, _depth + 1));
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes a VehiclePosition message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.VehiclePosition
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.VehiclePosition} VehiclePosition
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			VehiclePosition.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a VehiclePosition message.
			* @function verify
			* @memberof transit_realtime.VehiclePosition
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			VehiclePosition.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.trip != null && message.hasOwnProperty("trip")) {
					var error = $root.transit_realtime.TripDescriptor.verify(message.trip, _depth + 1);
					if (error) return "trip." + error;
				}
				if (message.vehicle != null && message.hasOwnProperty("vehicle")) {
					var error = $root.transit_realtime.VehicleDescriptor.verify(message.vehicle, _depth + 1);
					if (error) return "vehicle." + error;
				}
				if (message.position != null && message.hasOwnProperty("position")) {
					var error = $root.transit_realtime.Position.verify(message.position, _depth + 1);
					if (error) return "position." + error;
				}
				if (message.currentStopSequence != null && message.hasOwnProperty("currentStopSequence")) {
					if (!$util.isInteger(message.currentStopSequence)) return "currentStopSequence: integer expected";
				}
				if (message.stopId != null && message.hasOwnProperty("stopId")) {
					if (!$util.isString(message.stopId)) return "stopId: string expected";
				}
				if (message.currentStatus != null && message.hasOwnProperty("currentStatus")) switch (message.currentStatus) {
					default: return "currentStatus: enum value expected";
					case 0:
					case 1:
					case 2:
				}
				if (message.timestamp != null && message.hasOwnProperty("timestamp")) {
					if (!$util.isInteger(message.timestamp) && !(message.timestamp && $util.isInteger(message.timestamp.low) && $util.isInteger(message.timestamp.high))) return "timestamp: integer|Long expected";
				}
				if (message.congestionLevel != null && message.hasOwnProperty("congestionLevel")) switch (message.congestionLevel) {
					default: return "congestionLevel: enum value expected";
					case 0:
					case 1:
					case 2:
					case 3:
					case 4:
				}
				if (message.occupancyStatus != null && message.hasOwnProperty("occupancyStatus")) switch (message.occupancyStatus) {
					default: return "occupancyStatus: enum value expected";
					case 0:
					case 1:
					case 2:
					case 3:
					case 4:
					case 5:
					case 6:
					case 7:
					case 8:
				}
				if (message.occupancyPercentage != null && message.hasOwnProperty("occupancyPercentage")) {
					if (!$util.isInteger(message.occupancyPercentage)) return "occupancyPercentage: integer expected";
				}
				if (message.multiCarriageDetails != null && message.hasOwnProperty("multiCarriageDetails")) {
					if (!Array.isArray(message.multiCarriageDetails)) return "multiCarriageDetails: array expected";
					for (var i = 0; i < message.multiCarriageDetails.length; ++i) {
						var error = $root.transit_realtime.VehiclePosition.CarriageDetails.verify(message.multiCarriageDetails[i], _depth + 1);
						if (error) return "multiCarriageDetails." + error;
					}
				}
				return null;
			};
			/**
			* Creates a VehiclePosition message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.VehiclePosition
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.VehiclePosition} VehiclePosition
			*/
			VehiclePosition.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.VehiclePosition) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.VehiclePosition();
				if (object.trip != null) {
					if (typeof object.trip !== "object") throw TypeError(".transit_realtime.VehiclePosition.trip: object expected");
					message.trip = $root.transit_realtime.TripDescriptor.fromObject(object.trip, _depth + 1);
				}
				if (object.vehicle != null) {
					if (typeof object.vehicle !== "object") throw TypeError(".transit_realtime.VehiclePosition.vehicle: object expected");
					message.vehicle = $root.transit_realtime.VehicleDescriptor.fromObject(object.vehicle, _depth + 1);
				}
				if (object.position != null) {
					if (typeof object.position !== "object") throw TypeError(".transit_realtime.VehiclePosition.position: object expected");
					message.position = $root.transit_realtime.Position.fromObject(object.position, _depth + 1);
				}
				if (object.currentStopSequence != null) message.currentStopSequence = object.currentStopSequence >>> 0;
				if (object.stopId != null) message.stopId = String(object.stopId);
				switch (object.currentStatus) {
					case "INCOMING_AT":
					case 0:
						message.currentStatus = 0;
						break;
					case "STOPPED_AT":
					case 1:
						message.currentStatus = 1;
						break;
					default:
						if (typeof object.currentStatus === "number") {
							message.currentStatus = object.currentStatus;
							break;
						}
						break;
					case "IN_TRANSIT_TO":
					case 2: message.currentStatus = 2;
				}
				if (object.timestamp != null) {
					if ($util.Long) (message.timestamp = $util.Long.fromValue(object.timestamp)).unsigned = true;
					else if (typeof object.timestamp === "string") message.timestamp = parseInt(object.timestamp, 10);
					else if (typeof object.timestamp === "number") message.timestamp = object.timestamp;
					else if (typeof object.timestamp === "object") message.timestamp = new $util.LongBits(object.timestamp.low >>> 0, object.timestamp.high >>> 0).toNumber(true);
				}
				switch (object.congestionLevel) {
					default:
						if (typeof object.congestionLevel === "number") {
							message.congestionLevel = object.congestionLevel;
							break;
						}
						break;
					case "UNKNOWN_CONGESTION_LEVEL":
					case 0:
						message.congestionLevel = 0;
						break;
					case "RUNNING_SMOOTHLY":
					case 1:
						message.congestionLevel = 1;
						break;
					case "STOP_AND_GO":
					case 2:
						message.congestionLevel = 2;
						break;
					case "CONGESTION":
					case 3:
						message.congestionLevel = 3;
						break;
					case "SEVERE_CONGESTION":
					case 4: message.congestionLevel = 4;
				}
				switch (object.occupancyStatus) {
					default:
						if (typeof object.occupancyStatus === "number") {
							message.occupancyStatus = object.occupancyStatus;
							break;
						}
						break;
					case "EMPTY":
					case 0:
						message.occupancyStatus = 0;
						break;
					case "MANY_SEATS_AVAILABLE":
					case 1:
						message.occupancyStatus = 1;
						break;
					case "FEW_SEATS_AVAILABLE":
					case 2:
						message.occupancyStatus = 2;
						break;
					case "STANDING_ROOM_ONLY":
					case 3:
						message.occupancyStatus = 3;
						break;
					case "CRUSHED_STANDING_ROOM_ONLY":
					case 4:
						message.occupancyStatus = 4;
						break;
					case "FULL":
					case 5:
						message.occupancyStatus = 5;
						break;
					case "NOT_ACCEPTING_PASSENGERS":
					case 6:
						message.occupancyStatus = 6;
						break;
					case "NO_DATA_AVAILABLE":
					case 7:
						message.occupancyStatus = 7;
						break;
					case "NOT_BOARDABLE":
					case 8: message.occupancyStatus = 8;
				}
				if (object.occupancyPercentage != null) message.occupancyPercentage = object.occupancyPercentage >>> 0;
				if (object.multiCarriageDetails) {
					if (!Array.isArray(object.multiCarriageDetails)) throw TypeError(".transit_realtime.VehiclePosition.multiCarriageDetails: array expected");
					message.multiCarriageDetails = Array(object.multiCarriageDetails.length);
					for (var i = 0; i < object.multiCarriageDetails.length; ++i) {
						if (typeof object.multiCarriageDetails[i] !== "object") throw TypeError(".transit_realtime.VehiclePosition.multiCarriageDetails: object expected");
						message.multiCarriageDetails[i] = $root.transit_realtime.VehiclePosition.CarriageDetails.fromObject(object.multiCarriageDetails[i], _depth + 1);
					}
				}
				return message;
			};
			/**
			* Creates a plain object from a VehiclePosition message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.VehiclePosition
			* @static
			* @param {transit_realtime.VehiclePosition} message VehiclePosition
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			VehiclePosition.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.arrays || options.defaults) object.multiCarriageDetails = [];
				if (options.defaults) {
					object.trip = null;
					object.position = null;
					object.currentStopSequence = 0;
					object.currentStatus = options.enums === String ? "IN_TRANSIT_TO" : 2;
					if ($util.Long) {
						var long = new $util.Long(0, 0, true);
						object.timestamp = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
					} else object.timestamp = options.longs === String ? "0" : 0;
					object.congestionLevel = options.enums === String ? "UNKNOWN_CONGESTION_LEVEL" : 0;
					object.stopId = "";
					object.vehicle = null;
					object.occupancyStatus = options.enums === String ? "EMPTY" : 0;
					object.occupancyPercentage = 0;
				}
				if (message.trip != null && message.hasOwnProperty("trip")) object.trip = $root.transit_realtime.TripDescriptor.toObject(message.trip, options);
				if (message.position != null && message.hasOwnProperty("position")) object.position = $root.transit_realtime.Position.toObject(message.position, options);
				if (message.currentStopSequence != null && message.hasOwnProperty("currentStopSequence")) object.currentStopSequence = message.currentStopSequence;
				if (message.currentStatus != null && message.hasOwnProperty("currentStatus")) object.currentStatus = options.enums === String ? $root.transit_realtime.VehiclePosition.VehicleStopStatus[message.currentStatus] === void 0 ? message.currentStatus : $root.transit_realtime.VehiclePosition.VehicleStopStatus[message.currentStatus] : message.currentStatus;
				if (message.timestamp != null && message.hasOwnProperty("timestamp")) if (typeof message.timestamp === "number") object.timestamp = options.longs === String ? String(message.timestamp) : message.timestamp;
				else object.timestamp = options.longs === String ? $util.Long.prototype.toString.call(message.timestamp) : options.longs === Number ? new $util.LongBits(message.timestamp.low >>> 0, message.timestamp.high >>> 0).toNumber(true) : message.timestamp;
				if (message.congestionLevel != null && message.hasOwnProperty("congestionLevel")) object.congestionLevel = options.enums === String ? $root.transit_realtime.VehiclePosition.CongestionLevel[message.congestionLevel] === void 0 ? message.congestionLevel : $root.transit_realtime.VehiclePosition.CongestionLevel[message.congestionLevel] : message.congestionLevel;
				if (message.stopId != null && message.hasOwnProperty("stopId")) object.stopId = message.stopId;
				if (message.vehicle != null && message.hasOwnProperty("vehicle")) object.vehicle = $root.transit_realtime.VehicleDescriptor.toObject(message.vehicle, options);
				if (message.occupancyStatus != null && message.hasOwnProperty("occupancyStatus")) object.occupancyStatus = options.enums === String ? $root.transit_realtime.VehiclePosition.OccupancyStatus[message.occupancyStatus] === void 0 ? message.occupancyStatus : $root.transit_realtime.VehiclePosition.OccupancyStatus[message.occupancyStatus] : message.occupancyStatus;
				if (message.occupancyPercentage != null && message.hasOwnProperty("occupancyPercentage")) object.occupancyPercentage = message.occupancyPercentage;
				if (message.multiCarriageDetails && message.multiCarriageDetails.length) {
					object.multiCarriageDetails = Array(message.multiCarriageDetails.length);
					for (var j = 0; j < message.multiCarriageDetails.length; ++j) object.multiCarriageDetails[j] = $root.transit_realtime.VehiclePosition.CarriageDetails.toObject(message.multiCarriageDetails[j], options);
				}
				return object;
			};
			/**
			* Converts this VehiclePosition to JSON.
			* @function toJSON
			* @memberof transit_realtime.VehiclePosition
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			VehiclePosition.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for VehiclePosition
			* @function getTypeUrl
			* @memberof transit_realtime.VehiclePosition
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			VehiclePosition.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.VehiclePosition";
			};
			/**
			* VehicleStopStatus enum.
			* @name transit_realtime.VehiclePosition.VehicleStopStatus
			* @enum {number}
			* @property {number} INCOMING_AT=0 INCOMING_AT value
			* @property {number} STOPPED_AT=1 STOPPED_AT value
			* @property {number} IN_TRANSIT_TO=2 IN_TRANSIT_TO value
			*/
			VehiclePosition.VehicleStopStatus = (function() {
				var valuesById = {}, values = Object.create(valuesById);
				values[valuesById[0] = "INCOMING_AT"] = 0;
				values[valuesById[1] = "STOPPED_AT"] = 1;
				values[valuesById[2] = "IN_TRANSIT_TO"] = 2;
				return values;
			})();
			/**
			* CongestionLevel enum.
			* @name transit_realtime.VehiclePosition.CongestionLevel
			* @enum {number}
			* @property {number} UNKNOWN_CONGESTION_LEVEL=0 UNKNOWN_CONGESTION_LEVEL value
			* @property {number} RUNNING_SMOOTHLY=1 RUNNING_SMOOTHLY value
			* @property {number} STOP_AND_GO=2 STOP_AND_GO value
			* @property {number} CONGESTION=3 CONGESTION value
			* @property {number} SEVERE_CONGESTION=4 SEVERE_CONGESTION value
			*/
			VehiclePosition.CongestionLevel = (function() {
				var valuesById = {}, values = Object.create(valuesById);
				values[valuesById[0] = "UNKNOWN_CONGESTION_LEVEL"] = 0;
				values[valuesById[1] = "RUNNING_SMOOTHLY"] = 1;
				values[valuesById[2] = "STOP_AND_GO"] = 2;
				values[valuesById[3] = "CONGESTION"] = 3;
				values[valuesById[4] = "SEVERE_CONGESTION"] = 4;
				return values;
			})();
			/**
			* OccupancyStatus enum.
			* @name transit_realtime.VehiclePosition.OccupancyStatus
			* @enum {number}
			* @property {number} EMPTY=0 EMPTY value
			* @property {number} MANY_SEATS_AVAILABLE=1 MANY_SEATS_AVAILABLE value
			* @property {number} FEW_SEATS_AVAILABLE=2 FEW_SEATS_AVAILABLE value
			* @property {number} STANDING_ROOM_ONLY=3 STANDING_ROOM_ONLY value
			* @property {number} CRUSHED_STANDING_ROOM_ONLY=4 CRUSHED_STANDING_ROOM_ONLY value
			* @property {number} FULL=5 FULL value
			* @property {number} NOT_ACCEPTING_PASSENGERS=6 NOT_ACCEPTING_PASSENGERS value
			* @property {number} NO_DATA_AVAILABLE=7 NO_DATA_AVAILABLE value
			* @property {number} NOT_BOARDABLE=8 NOT_BOARDABLE value
			*/
			VehiclePosition.OccupancyStatus = (function() {
				var valuesById = {}, values = Object.create(valuesById);
				values[valuesById[0] = "EMPTY"] = 0;
				values[valuesById[1] = "MANY_SEATS_AVAILABLE"] = 1;
				values[valuesById[2] = "FEW_SEATS_AVAILABLE"] = 2;
				values[valuesById[3] = "STANDING_ROOM_ONLY"] = 3;
				values[valuesById[4] = "CRUSHED_STANDING_ROOM_ONLY"] = 4;
				values[valuesById[5] = "FULL"] = 5;
				values[valuesById[6] = "NOT_ACCEPTING_PASSENGERS"] = 6;
				values[valuesById[7] = "NO_DATA_AVAILABLE"] = 7;
				values[valuesById[8] = "NOT_BOARDABLE"] = 8;
				return values;
			})();
			VehiclePosition.CarriageDetails = (function() {
				/**
				* Properties of a CarriageDetails.
				* @memberof transit_realtime.VehiclePosition
				* @interface ICarriageDetails
				* @property {string|null} [id] CarriageDetails id
				* @property {string|null} [label] CarriageDetails label
				* @property {transit_realtime.VehiclePosition.OccupancyStatus|null} [occupancyStatus] CarriageDetails occupancyStatus
				* @property {number|null} [occupancyPercentage] CarriageDetails occupancyPercentage
				* @property {number|null} [carriageSequence] CarriageDetails carriageSequence
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				/**
				* Constructs a new CarriageDetails.
				* @memberof transit_realtime.VehiclePosition
				* @classdesc Represents a CarriageDetails.
				* @implements ICarriageDetails
				* @constructor
				* @param {transit_realtime.VehiclePosition.ICarriageDetails=} [properties] Properties to set
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				function CarriageDetails(properties) {
					if (properties) {
						for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
					}
				}
				/**
				* CarriageDetails id.
				* @member {string} id
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @instance
				*/
				CarriageDetails.prototype.id = "";
				/**
				* CarriageDetails label.
				* @member {string} label
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @instance
				*/
				CarriageDetails.prototype.label = "";
				/**
				* CarriageDetails occupancyStatus.
				* @member {transit_realtime.VehiclePosition.OccupancyStatus} occupancyStatus
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @instance
				*/
				CarriageDetails.prototype.occupancyStatus = 7;
				/**
				* CarriageDetails occupancyPercentage.
				* @member {number} occupancyPercentage
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @instance
				*/
				CarriageDetails.prototype.occupancyPercentage = -1;
				/**
				* CarriageDetails carriageSequence.
				* @member {number} carriageSequence
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @instance
				*/
				CarriageDetails.prototype.carriageSequence = 0;
				/**
				* Creates a new CarriageDetails instance using the specified properties.
				* @function create
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @static
				* @param {transit_realtime.VehiclePosition.ICarriageDetails=} [properties] Properties to set
				* @returns {transit_realtime.VehiclePosition.CarriageDetails} CarriageDetails instance
				*/
				CarriageDetails.create = function create(properties) {
					return new CarriageDetails(properties);
				};
				/**
				* Encodes the specified CarriageDetails message. Does not implicitly {@link transit_realtime.VehiclePosition.CarriageDetails.verify|verify} messages.
				* @function encode
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @static
				* @param {transit_realtime.VehiclePosition.ICarriageDetails} message CarriageDetails message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				CarriageDetails.encode = function encode(message, writer) {
					if (!writer) writer = $Writer.create();
					if (message.id != null && Object.hasOwnProperty.call(message, "id")) writer.uint32(10).string(message.id);
					if (message.label != null && Object.hasOwnProperty.call(message, "label")) writer.uint32(18).string(message.label);
					if (message.occupancyStatus != null && Object.hasOwnProperty.call(message, "occupancyStatus")) writer.uint32(24).int32(message.occupancyStatus);
					if (message.occupancyPercentage != null && Object.hasOwnProperty.call(message, "occupancyPercentage")) writer.uint32(32).int32(message.occupancyPercentage);
					if (message.carriageSequence != null && Object.hasOwnProperty.call(message, "carriageSequence")) writer.uint32(40).uint32(message.carriageSequence);
					if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
					return writer;
				};
				/**
				* Encodes the specified CarriageDetails message, length delimited. Does not implicitly {@link transit_realtime.VehiclePosition.CarriageDetails.verify|verify} messages.
				* @function encodeDelimited
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @static
				* @param {transit_realtime.VehiclePosition.ICarriageDetails} message CarriageDetails message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				CarriageDetails.encodeDelimited = function encodeDelimited(message, writer) {
					return this.encode(message, writer).ldelim();
				};
				/**
				* Decodes a CarriageDetails message from the specified reader or buffer.
				* @function decode
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @param {number} [length] Message length if known beforehand
				* @returns {transit_realtime.VehiclePosition.CarriageDetails} CarriageDetails
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				CarriageDetails.decode = function decode(reader, length, _end, _depth, _target) {
					if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
					if (_depth === void 0) _depth = 0;
					if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
					var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.VehiclePosition.CarriageDetails();
					while (reader.pos < end) {
						var start = reader.pos;
						var tag = reader.tag();
						if (tag === _end) {
							_end = void 0;
							break;
						}
						var wireType = tag & 7;
						switch (tag >>>= 3) {
							case 1:
								if (wireType !== 2) break;
								message.id = reader.string();
								continue;
							case 2:
								if (wireType !== 2) break;
								message.label = reader.string();
								continue;
							case 3:
								if (wireType !== 0) break;
								message.occupancyStatus = reader.int32();
								continue;
							case 4:
								if (wireType !== 0) break;
								message.occupancyPercentage = reader.int32();
								continue;
							case 5:
								if (wireType !== 0) break;
								message.carriageSequence = reader.uint32();
								continue;
						}
						reader.skipType(wireType, _depth, tag);
						$util.makeProp(message, "$unknowns", false);
						(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
					}
					if (_end !== void 0) throw Error("missing end group");
					return message;
				};
				/**
				* Decodes a CarriageDetails message from the specified reader or buffer, length delimited.
				* @function decodeDelimited
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @returns {transit_realtime.VehiclePosition.CarriageDetails} CarriageDetails
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				CarriageDetails.decodeDelimited = function decodeDelimited(reader) {
					if (!(reader instanceof $Reader)) reader = new $Reader(reader);
					return this.decode(reader, reader.uint32());
				};
				/**
				* Verifies a CarriageDetails message.
				* @function verify
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @static
				* @param {Object.<string,*>} message Plain object to verify
				* @returns {string|null} `null` if valid, otherwise the reason why it is not
				*/
				CarriageDetails.verify = function verify(message, _depth) {
					if (typeof message !== "object" || message === null) return "object expected";
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) return "max depth exceeded";
					if (message.id != null && message.hasOwnProperty("id")) {
						if (!$util.isString(message.id)) return "id: string expected";
					}
					if (message.label != null && message.hasOwnProperty("label")) {
						if (!$util.isString(message.label)) return "label: string expected";
					}
					if (message.occupancyStatus != null && message.hasOwnProperty("occupancyStatus")) switch (message.occupancyStatus) {
						default: return "occupancyStatus: enum value expected";
						case 0:
						case 1:
						case 2:
						case 3:
						case 4:
						case 5:
						case 6:
						case 7:
						case 8:
					}
					if (message.occupancyPercentage != null && message.hasOwnProperty("occupancyPercentage")) {
						if (!$util.isInteger(message.occupancyPercentage)) return "occupancyPercentage: integer expected";
					}
					if (message.carriageSequence != null && message.hasOwnProperty("carriageSequence")) {
						if (!$util.isInteger(message.carriageSequence)) return "carriageSequence: integer expected";
					}
					return null;
				};
				/**
				* Creates a CarriageDetails message from a plain object. Also converts values to their respective internal types.
				* @function fromObject
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @static
				* @param {Object.<string,*>} object Plain object
				* @returns {transit_realtime.VehiclePosition.CarriageDetails} CarriageDetails
				*/
				CarriageDetails.fromObject = function fromObject(object, _depth) {
					if (object instanceof $root.transit_realtime.VehiclePosition.CarriageDetails) return object;
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
					var message = new $root.transit_realtime.VehiclePosition.CarriageDetails();
					if (object.id != null) message.id = String(object.id);
					if (object.label != null) message.label = String(object.label);
					switch (object.occupancyStatus) {
						case "EMPTY":
						case 0:
							message.occupancyStatus = 0;
							break;
						case "MANY_SEATS_AVAILABLE":
						case 1:
							message.occupancyStatus = 1;
							break;
						case "FEW_SEATS_AVAILABLE":
						case 2:
							message.occupancyStatus = 2;
							break;
						case "STANDING_ROOM_ONLY":
						case 3:
							message.occupancyStatus = 3;
							break;
						case "CRUSHED_STANDING_ROOM_ONLY":
						case 4:
							message.occupancyStatus = 4;
							break;
						case "FULL":
						case 5:
							message.occupancyStatus = 5;
							break;
						case "NOT_ACCEPTING_PASSENGERS":
						case 6:
							message.occupancyStatus = 6;
							break;
						default:
							if (typeof object.occupancyStatus === "number") {
								message.occupancyStatus = object.occupancyStatus;
								break;
							}
							break;
						case "NO_DATA_AVAILABLE":
						case 7:
							message.occupancyStatus = 7;
							break;
						case "NOT_BOARDABLE":
						case 8: message.occupancyStatus = 8;
					}
					if (object.occupancyPercentage != null) message.occupancyPercentage = object.occupancyPercentage | 0;
					if (object.carriageSequence != null) message.carriageSequence = object.carriageSequence >>> 0;
					return message;
				};
				/**
				* Creates a plain object from a CarriageDetails message. Also converts values to other types if specified.
				* @function toObject
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @static
				* @param {transit_realtime.VehiclePosition.CarriageDetails} message CarriageDetails
				* @param {$protobuf.IConversionOptions} [options] Conversion options
				* @returns {Object.<string,*>} Plain object
				*/
				CarriageDetails.toObject = function toObject(message, options) {
					if (!options) options = {};
					var object = {};
					if (options.defaults) {
						object.id = "";
						object.label = "";
						object.occupancyStatus = options.enums === String ? "NO_DATA_AVAILABLE" : 7;
						object.occupancyPercentage = -1;
						object.carriageSequence = 0;
					}
					if (message.id != null && message.hasOwnProperty("id")) object.id = message.id;
					if (message.label != null && message.hasOwnProperty("label")) object.label = message.label;
					if (message.occupancyStatus != null && message.hasOwnProperty("occupancyStatus")) object.occupancyStatus = options.enums === String ? $root.transit_realtime.VehiclePosition.OccupancyStatus[message.occupancyStatus] === void 0 ? message.occupancyStatus : $root.transit_realtime.VehiclePosition.OccupancyStatus[message.occupancyStatus] : message.occupancyStatus;
					if (message.occupancyPercentage != null && message.hasOwnProperty("occupancyPercentage")) object.occupancyPercentage = message.occupancyPercentage;
					if (message.carriageSequence != null && message.hasOwnProperty("carriageSequence")) object.carriageSequence = message.carriageSequence;
					return object;
				};
				/**
				* Converts this CarriageDetails to JSON.
				* @function toJSON
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @instance
				* @returns {Object.<string,*>} JSON object
				*/
				CarriageDetails.prototype.toJSON = function toJSON() {
					return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
				};
				/**
				* Gets the type url for CarriageDetails
				* @function getTypeUrl
				* @memberof transit_realtime.VehiclePosition.CarriageDetails
				* @static
				* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
				* @returns {string} The type url
				*/
				CarriageDetails.getTypeUrl = function getTypeUrl(prefix) {
					if (prefix === void 0) prefix = "type.googleapis.com";
					return prefix + "/transit_realtime.VehiclePosition.CarriageDetails";
				};
				return CarriageDetails;
			})();
			return VehiclePosition;
		})();
		transit_realtime.Alert = (function() {
			/**
			* Properties of an Alert.
			* @memberof transit_realtime
			* @interface IAlert
			* @property {Array.<transit_realtime.ITimeRange>|null} [activePeriod] Alert activePeriod
			* @property {Array.<transit_realtime.ITimeRange>|null} [communicationPeriod] Alert communicationPeriod
			* @property {Array.<transit_realtime.ITimeRange>|null} [impactPeriod] Alert impactPeriod
			* @property {Array.<transit_realtime.IEntitySelector>|null} [informedEntity] Alert informedEntity
			* @property {transit_realtime.Alert.Cause|null} [cause] Alert cause
			* @property {transit_realtime.Alert.Effect|null} [effect] Alert effect
			* @property {transit_realtime.ITranslatedString|null} [url] Alert url
			* @property {transit_realtime.ITranslatedString|null} [headerText] Alert headerText
			* @property {transit_realtime.ITranslatedString|null} [descriptionText] Alert descriptionText
			* @property {transit_realtime.ITranslatedString|null} [ttsHeaderText] Alert ttsHeaderText
			* @property {transit_realtime.ITranslatedString|null} [ttsDescriptionText] Alert ttsDescriptionText
			* @property {transit_realtime.Alert.SeverityLevel|null} [severityLevel] Alert severityLevel
			* @property {transit_realtime.ITranslatedImage|null} [image] Alert image
			* @property {transit_realtime.ITranslatedString|null} [imageAlternativeText] Alert imageAlternativeText
			* @property {transit_realtime.ITranslatedString|null} [causeDetail] Alert causeDetail
			* @property {transit_realtime.ITranslatedString|null} [effectDetail] Alert effectDetail
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new Alert.
			* @memberof transit_realtime
			* @classdesc Represents an Alert.
			* @implements IAlert
			* @constructor
			* @param {transit_realtime.IAlert=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function Alert(properties) {
				this.activePeriod = [];
				this.communicationPeriod = [];
				this.impactPeriod = [];
				this.informedEntity = [];
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* Alert activePeriod.
			* @member {Array.<transit_realtime.ITimeRange>} activePeriod
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.activePeriod = $util.emptyArray;
			/**
			* Alert communicationPeriod.
			* @member {Array.<transit_realtime.ITimeRange>} communicationPeriod
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.communicationPeriod = $util.emptyArray;
			/**
			* Alert impactPeriod.
			* @member {Array.<transit_realtime.ITimeRange>} impactPeriod
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.impactPeriod = $util.emptyArray;
			/**
			* Alert informedEntity.
			* @member {Array.<transit_realtime.IEntitySelector>} informedEntity
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.informedEntity = $util.emptyArray;
			/**
			* Alert cause.
			* @member {transit_realtime.Alert.Cause} cause
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.cause = 1;
			/**
			* Alert effect.
			* @member {transit_realtime.Alert.Effect} effect
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.effect = 8;
			/**
			* Alert url.
			* @member {transit_realtime.ITranslatedString|null|undefined} url
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.url = null;
			/**
			* Alert headerText.
			* @member {transit_realtime.ITranslatedString|null|undefined} headerText
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.headerText = null;
			/**
			* Alert descriptionText.
			* @member {transit_realtime.ITranslatedString|null|undefined} descriptionText
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.descriptionText = null;
			/**
			* Alert ttsHeaderText.
			* @member {transit_realtime.ITranslatedString|null|undefined} ttsHeaderText
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.ttsHeaderText = null;
			/**
			* Alert ttsDescriptionText.
			* @member {transit_realtime.ITranslatedString|null|undefined} ttsDescriptionText
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.ttsDescriptionText = null;
			/**
			* Alert severityLevel.
			* @member {transit_realtime.Alert.SeverityLevel} severityLevel
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.severityLevel = 1;
			/**
			* Alert image.
			* @member {transit_realtime.ITranslatedImage|null|undefined} image
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.image = null;
			/**
			* Alert imageAlternativeText.
			* @member {transit_realtime.ITranslatedString|null|undefined} imageAlternativeText
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.imageAlternativeText = null;
			/**
			* Alert causeDetail.
			* @member {transit_realtime.ITranslatedString|null|undefined} causeDetail
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.causeDetail = null;
			/**
			* Alert effectDetail.
			* @member {transit_realtime.ITranslatedString|null|undefined} effectDetail
			* @memberof transit_realtime.Alert
			* @instance
			*/
			Alert.prototype.effectDetail = null;
			/**
			* Creates a new Alert instance using the specified properties.
			* @function create
			* @memberof transit_realtime.Alert
			* @static
			* @param {transit_realtime.IAlert=} [properties] Properties to set
			* @returns {transit_realtime.Alert} Alert instance
			*/
			Alert.create = function create(properties) {
				return new Alert(properties);
			};
			/**
			* Encodes the specified Alert message. Does not implicitly {@link transit_realtime.Alert.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.Alert
			* @static
			* @param {transit_realtime.IAlert} message Alert message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			Alert.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.activePeriod != null && message.activePeriod.length) for (var i = 0; i < message.activePeriod.length; ++i) $root.transit_realtime.TimeRange.encode(message.activePeriod[i], writer.uint32(10).fork()).ldelim();
				if (message.communicationPeriod != null && message.communicationPeriod.length) for (var i = 0; i < message.communicationPeriod.length; ++i) $root.transit_realtime.TimeRange.encode(message.communicationPeriod[i], writer.uint32(18).fork()).ldelim();
				if (message.impactPeriod != null && message.impactPeriod.length) for (var i = 0; i < message.impactPeriod.length; ++i) $root.transit_realtime.TimeRange.encode(message.impactPeriod[i], writer.uint32(26).fork()).ldelim();
				if (message.informedEntity != null && message.informedEntity.length) for (var i = 0; i < message.informedEntity.length; ++i) $root.transit_realtime.EntitySelector.encode(message.informedEntity[i], writer.uint32(42).fork()).ldelim();
				if (message.cause != null && Object.hasOwnProperty.call(message, "cause")) writer.uint32(48).int32(message.cause);
				if (message.effect != null && Object.hasOwnProperty.call(message, "effect")) writer.uint32(56).int32(message.effect);
				if (message.url != null && Object.hasOwnProperty.call(message, "url")) $root.transit_realtime.TranslatedString.encode(message.url, writer.uint32(66).fork()).ldelim();
				if (message.headerText != null && Object.hasOwnProperty.call(message, "headerText")) $root.transit_realtime.TranslatedString.encode(message.headerText, writer.uint32(82).fork()).ldelim();
				if (message.descriptionText != null && Object.hasOwnProperty.call(message, "descriptionText")) $root.transit_realtime.TranslatedString.encode(message.descriptionText, writer.uint32(90).fork()).ldelim();
				if (message.ttsHeaderText != null && Object.hasOwnProperty.call(message, "ttsHeaderText")) $root.transit_realtime.TranslatedString.encode(message.ttsHeaderText, writer.uint32(98).fork()).ldelim();
				if (message.ttsDescriptionText != null && Object.hasOwnProperty.call(message, "ttsDescriptionText")) $root.transit_realtime.TranslatedString.encode(message.ttsDescriptionText, writer.uint32(106).fork()).ldelim();
				if (message.severityLevel != null && Object.hasOwnProperty.call(message, "severityLevel")) writer.uint32(112).int32(message.severityLevel);
				if (message.image != null && Object.hasOwnProperty.call(message, "image")) $root.transit_realtime.TranslatedImage.encode(message.image, writer.uint32(122).fork()).ldelim();
				if (message.imageAlternativeText != null && Object.hasOwnProperty.call(message, "imageAlternativeText")) $root.transit_realtime.TranslatedString.encode(message.imageAlternativeText, writer.uint32(130).fork()).ldelim();
				if (message.causeDetail != null && Object.hasOwnProperty.call(message, "causeDetail")) $root.transit_realtime.TranslatedString.encode(message.causeDetail, writer.uint32(138).fork()).ldelim();
				if (message.effectDetail != null && Object.hasOwnProperty.call(message, "effectDetail")) $root.transit_realtime.TranslatedString.encode(message.effectDetail, writer.uint32(146).fork()).ldelim();
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified Alert message, length delimited. Does not implicitly {@link transit_realtime.Alert.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.Alert
			* @static
			* @param {transit_realtime.IAlert} message Alert message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			Alert.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes an Alert message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.Alert
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.Alert} Alert
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			Alert.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.Alert();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							if (!(message.activePeriod && message.activePeriod.length)) message.activePeriod = [];
							message.activePeriod.push($root.transit_realtime.TimeRange.decode(reader, reader.uint32(), void 0, _depth + 1));
							continue;
						case 2:
							if (wireType !== 2) break;
							if (!(message.communicationPeriod && message.communicationPeriod.length)) message.communicationPeriod = [];
							message.communicationPeriod.push($root.transit_realtime.TimeRange.decode(reader, reader.uint32(), void 0, _depth + 1));
							continue;
						case 3:
							if (wireType !== 2) break;
							if (!(message.impactPeriod && message.impactPeriod.length)) message.impactPeriod = [];
							message.impactPeriod.push($root.transit_realtime.TimeRange.decode(reader, reader.uint32(), void 0, _depth + 1));
							continue;
						case 5:
							if (wireType !== 2) break;
							if (!(message.informedEntity && message.informedEntity.length)) message.informedEntity = [];
							message.informedEntity.push($root.transit_realtime.EntitySelector.decode(reader, reader.uint32(), void 0, _depth + 1));
							continue;
						case 6:
							if (wireType !== 0) break;
							message.cause = reader.int32();
							continue;
						case 7:
							if (wireType !== 0) break;
							message.effect = reader.int32();
							continue;
						case 8:
							if (wireType !== 2) break;
							message.url = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.url);
							continue;
						case 10:
							if (wireType !== 2) break;
							message.headerText = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.headerText);
							continue;
						case 11:
							if (wireType !== 2) break;
							message.descriptionText = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.descriptionText);
							continue;
						case 12:
							if (wireType !== 2) break;
							message.ttsHeaderText = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.ttsHeaderText);
							continue;
						case 13:
							if (wireType !== 2) break;
							message.ttsDescriptionText = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.ttsDescriptionText);
							continue;
						case 14:
							if (wireType !== 0) break;
							message.severityLevel = reader.int32();
							continue;
						case 15:
							if (wireType !== 2) break;
							message.image = $root.transit_realtime.TranslatedImage.decode(reader, reader.uint32(), void 0, _depth + 1, message.image);
							continue;
						case 16:
							if (wireType !== 2) break;
							message.imageAlternativeText = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.imageAlternativeText);
							continue;
						case 17:
							if (wireType !== 2) break;
							message.causeDetail = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.causeDetail);
							continue;
						case 18:
							if (wireType !== 2) break;
							message.effectDetail = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.effectDetail);
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes an Alert message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.Alert
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.Alert} Alert
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			Alert.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies an Alert message.
			* @function verify
			* @memberof transit_realtime.Alert
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			Alert.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.activePeriod != null && message.hasOwnProperty("activePeriod")) {
					if (!Array.isArray(message.activePeriod)) return "activePeriod: array expected";
					for (var i = 0; i < message.activePeriod.length; ++i) {
						var error = $root.transit_realtime.TimeRange.verify(message.activePeriod[i], _depth + 1);
						if (error) return "activePeriod." + error;
					}
				}
				if (message.communicationPeriod != null && message.hasOwnProperty("communicationPeriod")) {
					if (!Array.isArray(message.communicationPeriod)) return "communicationPeriod: array expected";
					for (var i = 0; i < message.communicationPeriod.length; ++i) {
						var error = $root.transit_realtime.TimeRange.verify(message.communicationPeriod[i], _depth + 1);
						if (error) return "communicationPeriod." + error;
					}
				}
				if (message.impactPeriod != null && message.hasOwnProperty("impactPeriod")) {
					if (!Array.isArray(message.impactPeriod)) return "impactPeriod: array expected";
					for (var i = 0; i < message.impactPeriod.length; ++i) {
						var error = $root.transit_realtime.TimeRange.verify(message.impactPeriod[i], _depth + 1);
						if (error) return "impactPeriod." + error;
					}
				}
				if (message.informedEntity != null && message.hasOwnProperty("informedEntity")) {
					if (!Array.isArray(message.informedEntity)) return "informedEntity: array expected";
					for (var i = 0; i < message.informedEntity.length; ++i) {
						var error = $root.transit_realtime.EntitySelector.verify(message.informedEntity[i], _depth + 1);
						if (error) return "informedEntity." + error;
					}
				}
				if (message.cause != null && message.hasOwnProperty("cause")) switch (message.cause) {
					default: return "cause: enum value expected";
					case 1:
					case 2:
					case 3:
					case 4:
					case 5:
					case 6:
					case 7:
					case 8:
					case 9:
					case 10:
					case 11:
					case 12:
					case 13:
				}
				if (message.effect != null && message.hasOwnProperty("effect")) switch (message.effect) {
					default: return "effect: enum value expected";
					case 1:
					case 2:
					case 3:
					case 4:
					case 5:
					case 6:
					case 7:
					case 8:
					case 9:
					case 10:
					case 11:
				}
				if (message.url != null && message.hasOwnProperty("url")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.url, _depth + 1);
					if (error) return "url." + error;
				}
				if (message.headerText != null && message.hasOwnProperty("headerText")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.headerText, _depth + 1);
					if (error) return "headerText." + error;
				}
				if (message.descriptionText != null && message.hasOwnProperty("descriptionText")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.descriptionText, _depth + 1);
					if (error) return "descriptionText." + error;
				}
				if (message.ttsHeaderText != null && message.hasOwnProperty("ttsHeaderText")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.ttsHeaderText, _depth + 1);
					if (error) return "ttsHeaderText." + error;
				}
				if (message.ttsDescriptionText != null && message.hasOwnProperty("ttsDescriptionText")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.ttsDescriptionText, _depth + 1);
					if (error) return "ttsDescriptionText." + error;
				}
				if (message.severityLevel != null && message.hasOwnProperty("severityLevel")) switch (message.severityLevel) {
					default: return "severityLevel: enum value expected";
					case 1:
					case 2:
					case 3:
					case 4:
				}
				if (message.image != null && message.hasOwnProperty("image")) {
					var error = $root.transit_realtime.TranslatedImage.verify(message.image, _depth + 1);
					if (error) return "image." + error;
				}
				if (message.imageAlternativeText != null && message.hasOwnProperty("imageAlternativeText")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.imageAlternativeText, _depth + 1);
					if (error) return "imageAlternativeText." + error;
				}
				if (message.causeDetail != null && message.hasOwnProperty("causeDetail")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.causeDetail, _depth + 1);
					if (error) return "causeDetail." + error;
				}
				if (message.effectDetail != null && message.hasOwnProperty("effectDetail")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.effectDetail, _depth + 1);
					if (error) return "effectDetail." + error;
				}
				return null;
			};
			/**
			* Creates an Alert message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.Alert
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.Alert} Alert
			*/
			Alert.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.Alert) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.Alert();
				if (object.activePeriod) {
					if (!Array.isArray(object.activePeriod)) throw TypeError(".transit_realtime.Alert.activePeriod: array expected");
					message.activePeriod = Array(object.activePeriod.length);
					for (var i = 0; i < object.activePeriod.length; ++i) {
						if (typeof object.activePeriod[i] !== "object") throw TypeError(".transit_realtime.Alert.activePeriod: object expected");
						message.activePeriod[i] = $root.transit_realtime.TimeRange.fromObject(object.activePeriod[i], _depth + 1);
					}
				}
				if (object.communicationPeriod) {
					if (!Array.isArray(object.communicationPeriod)) throw TypeError(".transit_realtime.Alert.communicationPeriod: array expected");
					message.communicationPeriod = Array(object.communicationPeriod.length);
					for (var i = 0; i < object.communicationPeriod.length; ++i) {
						if (typeof object.communicationPeriod[i] !== "object") throw TypeError(".transit_realtime.Alert.communicationPeriod: object expected");
						message.communicationPeriod[i] = $root.transit_realtime.TimeRange.fromObject(object.communicationPeriod[i], _depth + 1);
					}
				}
				if (object.impactPeriod) {
					if (!Array.isArray(object.impactPeriod)) throw TypeError(".transit_realtime.Alert.impactPeriod: array expected");
					message.impactPeriod = Array(object.impactPeriod.length);
					for (var i = 0; i < object.impactPeriod.length; ++i) {
						if (typeof object.impactPeriod[i] !== "object") throw TypeError(".transit_realtime.Alert.impactPeriod: object expected");
						message.impactPeriod[i] = $root.transit_realtime.TimeRange.fromObject(object.impactPeriod[i], _depth + 1);
					}
				}
				if (object.informedEntity) {
					if (!Array.isArray(object.informedEntity)) throw TypeError(".transit_realtime.Alert.informedEntity: array expected");
					message.informedEntity = Array(object.informedEntity.length);
					for (var i = 0; i < object.informedEntity.length; ++i) {
						if (typeof object.informedEntity[i] !== "object") throw TypeError(".transit_realtime.Alert.informedEntity: object expected");
						message.informedEntity[i] = $root.transit_realtime.EntitySelector.fromObject(object.informedEntity[i], _depth + 1);
					}
				}
				switch (object.cause) {
					default:
						if (typeof object.cause === "number") {
							message.cause = object.cause;
							break;
						}
						break;
					case "UNKNOWN_CAUSE":
					case 1:
						message.cause = 1;
						break;
					case "OTHER_CAUSE":
					case 2:
						message.cause = 2;
						break;
					case "TECHNICAL_PROBLEM":
					case 3:
						message.cause = 3;
						break;
					case "STRIKE":
					case 4:
						message.cause = 4;
						break;
					case "DEMONSTRATION":
					case 5:
						message.cause = 5;
						break;
					case "ACCIDENT":
					case 6:
						message.cause = 6;
						break;
					case "HOLIDAY":
					case 7:
						message.cause = 7;
						break;
					case "WEATHER":
					case 8:
						message.cause = 8;
						break;
					case "MAINTENANCE":
					case 9:
						message.cause = 9;
						break;
					case "CONSTRUCTION":
					case 10:
						message.cause = 10;
						break;
					case "POLICE_ACTIVITY":
					case 11:
						message.cause = 11;
						break;
					case "MEDICAL_EMERGENCY":
					case 12:
						message.cause = 12;
						break;
					case "SPECIAL_EVENT":
					case 13: message.cause = 13;
				}
				switch (object.effect) {
					case "NO_SERVICE":
					case 1:
						message.effect = 1;
						break;
					case "REDUCED_SERVICE":
					case 2:
						message.effect = 2;
						break;
					case "SIGNIFICANT_DELAYS":
					case 3:
						message.effect = 3;
						break;
					case "DETOUR":
					case 4:
						message.effect = 4;
						break;
					case "ADDITIONAL_SERVICE":
					case 5:
						message.effect = 5;
						break;
					case "MODIFIED_SERVICE":
					case 6:
						message.effect = 6;
						break;
					case "OTHER_EFFECT":
					case 7:
						message.effect = 7;
						break;
					default:
						if (typeof object.effect === "number") {
							message.effect = object.effect;
							break;
						}
						break;
					case "UNKNOWN_EFFECT":
					case 8:
						message.effect = 8;
						break;
					case "STOP_MOVED":
					case 9:
						message.effect = 9;
						break;
					case "NO_EFFECT":
					case 10:
						message.effect = 10;
						break;
					case "ACCESSIBILITY_ISSUE":
					case 11: message.effect = 11;
				}
				if (object.url != null) {
					if (typeof object.url !== "object") throw TypeError(".transit_realtime.Alert.url: object expected");
					message.url = $root.transit_realtime.TranslatedString.fromObject(object.url, _depth + 1);
				}
				if (object.headerText != null) {
					if (typeof object.headerText !== "object") throw TypeError(".transit_realtime.Alert.headerText: object expected");
					message.headerText = $root.transit_realtime.TranslatedString.fromObject(object.headerText, _depth + 1);
				}
				if (object.descriptionText != null) {
					if (typeof object.descriptionText !== "object") throw TypeError(".transit_realtime.Alert.descriptionText: object expected");
					message.descriptionText = $root.transit_realtime.TranslatedString.fromObject(object.descriptionText, _depth + 1);
				}
				if (object.ttsHeaderText != null) {
					if (typeof object.ttsHeaderText !== "object") throw TypeError(".transit_realtime.Alert.ttsHeaderText: object expected");
					message.ttsHeaderText = $root.transit_realtime.TranslatedString.fromObject(object.ttsHeaderText, _depth + 1);
				}
				if (object.ttsDescriptionText != null) {
					if (typeof object.ttsDescriptionText !== "object") throw TypeError(".transit_realtime.Alert.ttsDescriptionText: object expected");
					message.ttsDescriptionText = $root.transit_realtime.TranslatedString.fromObject(object.ttsDescriptionText, _depth + 1);
				}
				switch (object.severityLevel) {
					default:
						if (typeof object.severityLevel === "number") {
							message.severityLevel = object.severityLevel;
							break;
						}
						break;
					case "UNKNOWN_SEVERITY":
					case 1:
						message.severityLevel = 1;
						break;
					case "INFO":
					case 2:
						message.severityLevel = 2;
						break;
					case "WARNING":
					case 3:
						message.severityLevel = 3;
						break;
					case "SEVERE":
					case 4: message.severityLevel = 4;
				}
				if (object.image != null) {
					if (typeof object.image !== "object") throw TypeError(".transit_realtime.Alert.image: object expected");
					message.image = $root.transit_realtime.TranslatedImage.fromObject(object.image, _depth + 1);
				}
				if (object.imageAlternativeText != null) {
					if (typeof object.imageAlternativeText !== "object") throw TypeError(".transit_realtime.Alert.imageAlternativeText: object expected");
					message.imageAlternativeText = $root.transit_realtime.TranslatedString.fromObject(object.imageAlternativeText, _depth + 1);
				}
				if (object.causeDetail != null) {
					if (typeof object.causeDetail !== "object") throw TypeError(".transit_realtime.Alert.causeDetail: object expected");
					message.causeDetail = $root.transit_realtime.TranslatedString.fromObject(object.causeDetail, _depth + 1);
				}
				if (object.effectDetail != null) {
					if (typeof object.effectDetail !== "object") throw TypeError(".transit_realtime.Alert.effectDetail: object expected");
					message.effectDetail = $root.transit_realtime.TranslatedString.fromObject(object.effectDetail, _depth + 1);
				}
				return message;
			};
			/**
			* Creates a plain object from an Alert message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.Alert
			* @static
			* @param {transit_realtime.Alert} message Alert
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			Alert.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.arrays || options.defaults) {
					object.activePeriod = [];
					object.communicationPeriod = [];
					object.impactPeriod = [];
					object.informedEntity = [];
				}
				if (options.defaults) {
					object.cause = options.enums === String ? "UNKNOWN_CAUSE" : 1;
					object.effect = options.enums === String ? "UNKNOWN_EFFECT" : 8;
					object.url = null;
					object.headerText = null;
					object.descriptionText = null;
					object.ttsHeaderText = null;
					object.ttsDescriptionText = null;
					object.severityLevel = options.enums === String ? "UNKNOWN_SEVERITY" : 1;
					object.image = null;
					object.imageAlternativeText = null;
					object.causeDetail = null;
					object.effectDetail = null;
				}
				if (message.activePeriod && message.activePeriod.length) {
					object.activePeriod = Array(message.activePeriod.length);
					for (var j = 0; j < message.activePeriod.length; ++j) object.activePeriod[j] = $root.transit_realtime.TimeRange.toObject(message.activePeriod[j], options);
				}
				if (message.communicationPeriod && message.communicationPeriod.length) {
					object.communicationPeriod = Array(message.communicationPeriod.length);
					for (var j = 0; j < message.communicationPeriod.length; ++j) object.communicationPeriod[j] = $root.transit_realtime.TimeRange.toObject(message.communicationPeriod[j], options);
				}
				if (message.impactPeriod && message.impactPeriod.length) {
					object.impactPeriod = Array(message.impactPeriod.length);
					for (var j = 0; j < message.impactPeriod.length; ++j) object.impactPeriod[j] = $root.transit_realtime.TimeRange.toObject(message.impactPeriod[j], options);
				}
				if (message.informedEntity && message.informedEntity.length) {
					object.informedEntity = Array(message.informedEntity.length);
					for (var j = 0; j < message.informedEntity.length; ++j) object.informedEntity[j] = $root.transit_realtime.EntitySelector.toObject(message.informedEntity[j], options);
				}
				if (message.cause != null && message.hasOwnProperty("cause")) object.cause = options.enums === String ? $root.transit_realtime.Alert.Cause[message.cause] === void 0 ? message.cause : $root.transit_realtime.Alert.Cause[message.cause] : message.cause;
				if (message.effect != null && message.hasOwnProperty("effect")) object.effect = options.enums === String ? $root.transit_realtime.Alert.Effect[message.effect] === void 0 ? message.effect : $root.transit_realtime.Alert.Effect[message.effect] : message.effect;
				if (message.url != null && message.hasOwnProperty("url")) object.url = $root.transit_realtime.TranslatedString.toObject(message.url, options);
				if (message.headerText != null && message.hasOwnProperty("headerText")) object.headerText = $root.transit_realtime.TranslatedString.toObject(message.headerText, options);
				if (message.descriptionText != null && message.hasOwnProperty("descriptionText")) object.descriptionText = $root.transit_realtime.TranslatedString.toObject(message.descriptionText, options);
				if (message.ttsHeaderText != null && message.hasOwnProperty("ttsHeaderText")) object.ttsHeaderText = $root.transit_realtime.TranslatedString.toObject(message.ttsHeaderText, options);
				if (message.ttsDescriptionText != null && message.hasOwnProperty("ttsDescriptionText")) object.ttsDescriptionText = $root.transit_realtime.TranslatedString.toObject(message.ttsDescriptionText, options);
				if (message.severityLevel != null && message.hasOwnProperty("severityLevel")) object.severityLevel = options.enums === String ? $root.transit_realtime.Alert.SeverityLevel[message.severityLevel] === void 0 ? message.severityLevel : $root.transit_realtime.Alert.SeverityLevel[message.severityLevel] : message.severityLevel;
				if (message.image != null && message.hasOwnProperty("image")) object.image = $root.transit_realtime.TranslatedImage.toObject(message.image, options);
				if (message.imageAlternativeText != null && message.hasOwnProperty("imageAlternativeText")) object.imageAlternativeText = $root.transit_realtime.TranslatedString.toObject(message.imageAlternativeText, options);
				if (message.causeDetail != null && message.hasOwnProperty("causeDetail")) object.causeDetail = $root.transit_realtime.TranslatedString.toObject(message.causeDetail, options);
				if (message.effectDetail != null && message.hasOwnProperty("effectDetail")) object.effectDetail = $root.transit_realtime.TranslatedString.toObject(message.effectDetail, options);
				return object;
			};
			/**
			* Converts this Alert to JSON.
			* @function toJSON
			* @memberof transit_realtime.Alert
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			Alert.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for Alert
			* @function getTypeUrl
			* @memberof transit_realtime.Alert
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			Alert.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.Alert";
			};
			/**
			* Cause enum.
			* @name transit_realtime.Alert.Cause
			* @enum {number}
			* @property {number} UNKNOWN_CAUSE=1 UNKNOWN_CAUSE value
			* @property {number} OTHER_CAUSE=2 OTHER_CAUSE value
			* @property {number} TECHNICAL_PROBLEM=3 TECHNICAL_PROBLEM value
			* @property {number} STRIKE=4 STRIKE value
			* @property {number} DEMONSTRATION=5 DEMONSTRATION value
			* @property {number} ACCIDENT=6 ACCIDENT value
			* @property {number} HOLIDAY=7 HOLIDAY value
			* @property {number} WEATHER=8 WEATHER value
			* @property {number} MAINTENANCE=9 MAINTENANCE value
			* @property {number} CONSTRUCTION=10 CONSTRUCTION value
			* @property {number} POLICE_ACTIVITY=11 POLICE_ACTIVITY value
			* @property {number} MEDICAL_EMERGENCY=12 MEDICAL_EMERGENCY value
			* @property {number} SPECIAL_EVENT=13 SPECIAL_EVENT value
			*/
			Alert.Cause = (function() {
				var valuesById = {}, values = Object.create(valuesById);
				values[valuesById[1] = "UNKNOWN_CAUSE"] = 1;
				values[valuesById[2] = "OTHER_CAUSE"] = 2;
				values[valuesById[3] = "TECHNICAL_PROBLEM"] = 3;
				values[valuesById[4] = "STRIKE"] = 4;
				values[valuesById[5] = "DEMONSTRATION"] = 5;
				values[valuesById[6] = "ACCIDENT"] = 6;
				values[valuesById[7] = "HOLIDAY"] = 7;
				values[valuesById[8] = "WEATHER"] = 8;
				values[valuesById[9] = "MAINTENANCE"] = 9;
				values[valuesById[10] = "CONSTRUCTION"] = 10;
				values[valuesById[11] = "POLICE_ACTIVITY"] = 11;
				values[valuesById[12] = "MEDICAL_EMERGENCY"] = 12;
				values[valuesById[13] = "SPECIAL_EVENT"] = 13;
				return values;
			})();
			/**
			* Effect enum.
			* @name transit_realtime.Alert.Effect
			* @enum {number}
			* @property {number} NO_SERVICE=1 NO_SERVICE value
			* @property {number} REDUCED_SERVICE=2 REDUCED_SERVICE value
			* @property {number} SIGNIFICANT_DELAYS=3 SIGNIFICANT_DELAYS value
			* @property {number} DETOUR=4 DETOUR value
			* @property {number} ADDITIONAL_SERVICE=5 ADDITIONAL_SERVICE value
			* @property {number} MODIFIED_SERVICE=6 MODIFIED_SERVICE value
			* @property {number} OTHER_EFFECT=7 OTHER_EFFECT value
			* @property {number} UNKNOWN_EFFECT=8 UNKNOWN_EFFECT value
			* @property {number} STOP_MOVED=9 STOP_MOVED value
			* @property {number} NO_EFFECT=10 NO_EFFECT value
			* @property {number} ACCESSIBILITY_ISSUE=11 ACCESSIBILITY_ISSUE value
			*/
			Alert.Effect = (function() {
				var valuesById = {}, values = Object.create(valuesById);
				values[valuesById[1] = "NO_SERVICE"] = 1;
				values[valuesById[2] = "REDUCED_SERVICE"] = 2;
				values[valuesById[3] = "SIGNIFICANT_DELAYS"] = 3;
				values[valuesById[4] = "DETOUR"] = 4;
				values[valuesById[5] = "ADDITIONAL_SERVICE"] = 5;
				values[valuesById[6] = "MODIFIED_SERVICE"] = 6;
				values[valuesById[7] = "OTHER_EFFECT"] = 7;
				values[valuesById[8] = "UNKNOWN_EFFECT"] = 8;
				values[valuesById[9] = "STOP_MOVED"] = 9;
				values[valuesById[10] = "NO_EFFECT"] = 10;
				values[valuesById[11] = "ACCESSIBILITY_ISSUE"] = 11;
				return values;
			})();
			/**
			* SeverityLevel enum.
			* @name transit_realtime.Alert.SeverityLevel
			* @enum {number}
			* @property {number} UNKNOWN_SEVERITY=1 UNKNOWN_SEVERITY value
			* @property {number} INFO=2 INFO value
			* @property {number} WARNING=3 WARNING value
			* @property {number} SEVERE=4 SEVERE value
			*/
			Alert.SeverityLevel = (function() {
				var valuesById = {}, values = Object.create(valuesById);
				values[valuesById[1] = "UNKNOWN_SEVERITY"] = 1;
				values[valuesById[2] = "INFO"] = 2;
				values[valuesById[3] = "WARNING"] = 3;
				values[valuesById[4] = "SEVERE"] = 4;
				return values;
			})();
			return Alert;
		})();
		transit_realtime.TimeRange = (function() {
			/**
			* Properties of a TimeRange.
			* @memberof transit_realtime
			* @interface ITimeRange
			* @property {number|Long|null} [start] TimeRange start
			* @property {number|Long|null} [end] TimeRange end
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new TimeRange.
			* @memberof transit_realtime
			* @classdesc Represents a TimeRange.
			* @implements ITimeRange
			* @constructor
			* @param {transit_realtime.ITimeRange=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function TimeRange(properties) {
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* TimeRange start.
			* @member {number|Long} start
			* @memberof transit_realtime.TimeRange
			* @instance
			*/
			TimeRange.prototype.start = $util.Long ? $util.Long.fromBits(0, 0, true) : 0;
			/**
			* TimeRange end.
			* @member {number|Long} end
			* @memberof transit_realtime.TimeRange
			* @instance
			*/
			TimeRange.prototype.end = $util.Long ? $util.Long.fromBits(0, 0, true) : 0;
			/**
			* Creates a new TimeRange instance using the specified properties.
			* @function create
			* @memberof transit_realtime.TimeRange
			* @static
			* @param {transit_realtime.ITimeRange=} [properties] Properties to set
			* @returns {transit_realtime.TimeRange} TimeRange instance
			*/
			TimeRange.create = function create(properties) {
				return new TimeRange(properties);
			};
			/**
			* Encodes the specified TimeRange message. Does not implicitly {@link transit_realtime.TimeRange.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.TimeRange
			* @static
			* @param {transit_realtime.ITimeRange} message TimeRange message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TimeRange.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.start != null && Object.hasOwnProperty.call(message, "start")) writer.uint32(8).uint64(message.start);
				if (message.end != null && Object.hasOwnProperty.call(message, "end")) writer.uint32(16).uint64(message.end);
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified TimeRange message, length delimited. Does not implicitly {@link transit_realtime.TimeRange.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.TimeRange
			* @static
			* @param {transit_realtime.ITimeRange} message TimeRange message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TimeRange.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a TimeRange message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.TimeRange
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.TimeRange} TimeRange
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TimeRange.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TimeRange();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 0) break;
							message.start = reader.uint64();
							continue;
						case 2:
							if (wireType !== 0) break;
							message.end = reader.uint64();
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes a TimeRange message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.TimeRange
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.TimeRange} TimeRange
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TimeRange.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a TimeRange message.
			* @function verify
			* @memberof transit_realtime.TimeRange
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			TimeRange.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.start != null && message.hasOwnProperty("start")) {
					if (!$util.isInteger(message.start) && !(message.start && $util.isInteger(message.start.low) && $util.isInteger(message.start.high))) return "start: integer|Long expected";
				}
				if (message.end != null && message.hasOwnProperty("end")) {
					if (!$util.isInteger(message.end) && !(message.end && $util.isInteger(message.end.low) && $util.isInteger(message.end.high))) return "end: integer|Long expected";
				}
				return null;
			};
			/**
			* Creates a TimeRange message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.TimeRange
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.TimeRange} TimeRange
			*/
			TimeRange.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.TimeRange) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.TimeRange();
				if (object.start != null) {
					if ($util.Long) (message.start = $util.Long.fromValue(object.start)).unsigned = true;
					else if (typeof object.start === "string") message.start = parseInt(object.start, 10);
					else if (typeof object.start === "number") message.start = object.start;
					else if (typeof object.start === "object") message.start = new $util.LongBits(object.start.low >>> 0, object.start.high >>> 0).toNumber(true);
				}
				if (object.end != null) {
					if ($util.Long) (message.end = $util.Long.fromValue(object.end)).unsigned = true;
					else if (typeof object.end === "string") message.end = parseInt(object.end, 10);
					else if (typeof object.end === "number") message.end = object.end;
					else if (typeof object.end === "object") message.end = new $util.LongBits(object.end.low >>> 0, object.end.high >>> 0).toNumber(true);
				}
				return message;
			};
			/**
			* Creates a plain object from a TimeRange message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.TimeRange
			* @static
			* @param {transit_realtime.TimeRange} message TimeRange
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			TimeRange.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.defaults) {
					if ($util.Long) {
						var long = new $util.Long(0, 0, true);
						object.start = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
					} else object.start = options.longs === String ? "0" : 0;
					if ($util.Long) {
						var long = new $util.Long(0, 0, true);
						object.end = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
					} else object.end = options.longs === String ? "0" : 0;
				}
				if (message.start != null && message.hasOwnProperty("start")) if (typeof message.start === "number") object.start = options.longs === String ? String(message.start) : message.start;
				else object.start = options.longs === String ? $util.Long.prototype.toString.call(message.start) : options.longs === Number ? new $util.LongBits(message.start.low >>> 0, message.start.high >>> 0).toNumber(true) : message.start;
				if (message.end != null && message.hasOwnProperty("end")) if (typeof message.end === "number") object.end = options.longs === String ? String(message.end) : message.end;
				else object.end = options.longs === String ? $util.Long.prototype.toString.call(message.end) : options.longs === Number ? new $util.LongBits(message.end.low >>> 0, message.end.high >>> 0).toNumber(true) : message.end;
				return object;
			};
			/**
			* Converts this TimeRange to JSON.
			* @function toJSON
			* @memberof transit_realtime.TimeRange
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			TimeRange.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for TimeRange
			* @function getTypeUrl
			* @memberof transit_realtime.TimeRange
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			TimeRange.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.TimeRange";
			};
			return TimeRange;
		})();
		transit_realtime.Position = (function() {
			/**
			* Properties of a Position.
			* @memberof transit_realtime
			* @interface IPosition
			* @property {number} latitude Position latitude
			* @property {number} longitude Position longitude
			* @property {number|null} [bearing] Position bearing
			* @property {number|null} [odometer] Position odometer
			* @property {number|null} [speed] Position speed
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new Position.
			* @memberof transit_realtime
			* @classdesc Represents a Position.
			* @implements IPosition
			* @constructor
			* @param {transit_realtime.IPosition=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function Position(properties) {
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* Position latitude.
			* @member {number} latitude
			* @memberof transit_realtime.Position
			* @instance
			*/
			Position.prototype.latitude = 0;
			/**
			* Position longitude.
			* @member {number} longitude
			* @memberof transit_realtime.Position
			* @instance
			*/
			Position.prototype.longitude = 0;
			/**
			* Position bearing.
			* @member {number} bearing
			* @memberof transit_realtime.Position
			* @instance
			*/
			Position.prototype.bearing = 0;
			/**
			* Position odometer.
			* @member {number} odometer
			* @memberof transit_realtime.Position
			* @instance
			*/
			Position.prototype.odometer = 0;
			/**
			* Position speed.
			* @member {number} speed
			* @memberof transit_realtime.Position
			* @instance
			*/
			Position.prototype.speed = 0;
			/**
			* Creates a new Position instance using the specified properties.
			* @function create
			* @memberof transit_realtime.Position
			* @static
			* @param {transit_realtime.IPosition=} [properties] Properties to set
			* @returns {transit_realtime.Position} Position instance
			*/
			Position.create = function create(properties) {
				return new Position(properties);
			};
			/**
			* Encodes the specified Position message. Does not implicitly {@link transit_realtime.Position.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.Position
			* @static
			* @param {transit_realtime.IPosition} message Position message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			Position.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				writer.uint32(13).float(message.latitude);
				writer.uint32(21).float(message.longitude);
				if (message.bearing != null && Object.hasOwnProperty.call(message, "bearing")) writer.uint32(29).float(message.bearing);
				if (message.odometer != null && Object.hasOwnProperty.call(message, "odometer")) writer.uint32(33).double(message.odometer);
				if (message.speed != null && Object.hasOwnProperty.call(message, "speed")) writer.uint32(45).float(message.speed);
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified Position message, length delimited. Does not implicitly {@link transit_realtime.Position.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.Position
			* @static
			* @param {transit_realtime.IPosition} message Position message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			Position.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a Position message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.Position
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.Position} Position
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			Position.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.Position();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 5) break;
							message.latitude = reader.float();
							continue;
						case 2:
							if (wireType !== 5) break;
							message.longitude = reader.float();
							continue;
						case 3:
							if (wireType !== 5) break;
							message.bearing = reader.float();
							continue;
						case 4:
							if (wireType !== 1) break;
							message.odometer = reader.double();
							continue;
						case 5:
							if (wireType !== 5) break;
							message.speed = reader.float();
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				if (!message.hasOwnProperty("latitude")) throw $util.ProtocolError("missing required 'latitude'", { instance: message });
				if (!message.hasOwnProperty("longitude")) throw $util.ProtocolError("missing required 'longitude'", { instance: message });
				return message;
			};
			/**
			* Decodes a Position message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.Position
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.Position} Position
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			Position.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a Position message.
			* @function verify
			* @memberof transit_realtime.Position
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			Position.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (typeof message.latitude !== "number") return "latitude: number expected";
				if (typeof message.longitude !== "number") return "longitude: number expected";
				if (message.bearing != null && message.hasOwnProperty("bearing")) {
					if (typeof message.bearing !== "number") return "bearing: number expected";
				}
				if (message.odometer != null && message.hasOwnProperty("odometer")) {
					if (typeof message.odometer !== "number") return "odometer: number expected";
				}
				if (message.speed != null && message.hasOwnProperty("speed")) {
					if (typeof message.speed !== "number") return "speed: number expected";
				}
				return null;
			};
			/**
			* Creates a Position message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.Position
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.Position} Position
			*/
			Position.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.Position) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.Position();
				if (object.latitude != null) message.latitude = Number(object.latitude);
				if (object.longitude != null) message.longitude = Number(object.longitude);
				if (object.bearing != null) message.bearing = Number(object.bearing);
				if (object.odometer != null) message.odometer = Number(object.odometer);
				if (object.speed != null) message.speed = Number(object.speed);
				return message;
			};
			/**
			* Creates a plain object from a Position message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.Position
			* @static
			* @param {transit_realtime.Position} message Position
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			Position.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.defaults) {
					object.latitude = 0;
					object.longitude = 0;
					object.bearing = 0;
					object.odometer = 0;
					object.speed = 0;
				}
				if (message.latitude != null && message.hasOwnProperty("latitude")) object.latitude = options.json && !isFinite(message.latitude) ? String(message.latitude) : message.latitude;
				if (message.longitude != null && message.hasOwnProperty("longitude")) object.longitude = options.json && !isFinite(message.longitude) ? String(message.longitude) : message.longitude;
				if (message.bearing != null && message.hasOwnProperty("bearing")) object.bearing = options.json && !isFinite(message.bearing) ? String(message.bearing) : message.bearing;
				if (message.odometer != null && message.hasOwnProperty("odometer")) object.odometer = options.json && !isFinite(message.odometer) ? String(message.odometer) : message.odometer;
				if (message.speed != null && message.hasOwnProperty("speed")) object.speed = options.json && !isFinite(message.speed) ? String(message.speed) : message.speed;
				return object;
			};
			/**
			* Converts this Position to JSON.
			* @function toJSON
			* @memberof transit_realtime.Position
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			Position.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for Position
			* @function getTypeUrl
			* @memberof transit_realtime.Position
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			Position.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.Position";
			};
			return Position;
		})();
		transit_realtime.TripDescriptor = (function() {
			/**
			* Properties of a TripDescriptor.
			* @memberof transit_realtime
			* @interface ITripDescriptor
			* @property {string|null} [tripId] TripDescriptor tripId
			* @property {string|null} [routeId] TripDescriptor routeId
			* @property {number|null} [directionId] TripDescriptor directionId
			* @property {string|null} [startTime] TripDescriptor startTime
			* @property {string|null} [startDate] TripDescriptor startDate
			* @property {transit_realtime.TripDescriptor.ScheduleRelationship|null} [scheduleRelationship] TripDescriptor scheduleRelationship
			* @property {transit_realtime.TripDescriptor.IModifiedTripSelector|null} [modifiedTrip] TripDescriptor modifiedTrip
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new TripDescriptor.
			* @memberof transit_realtime
			* @classdesc Represents a TripDescriptor.
			* @implements ITripDescriptor
			* @constructor
			* @param {transit_realtime.ITripDescriptor=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function TripDescriptor(properties) {
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* TripDescriptor tripId.
			* @member {string} tripId
			* @memberof transit_realtime.TripDescriptor
			* @instance
			*/
			TripDescriptor.prototype.tripId = "";
			/**
			* TripDescriptor routeId.
			* @member {string} routeId
			* @memberof transit_realtime.TripDescriptor
			* @instance
			*/
			TripDescriptor.prototype.routeId = "";
			/**
			* TripDescriptor directionId.
			* @member {number} directionId
			* @memberof transit_realtime.TripDescriptor
			* @instance
			*/
			TripDescriptor.prototype.directionId = 0;
			/**
			* TripDescriptor startTime.
			* @member {string} startTime
			* @memberof transit_realtime.TripDescriptor
			* @instance
			*/
			TripDescriptor.prototype.startTime = "";
			/**
			* TripDescriptor startDate.
			* @member {string} startDate
			* @memberof transit_realtime.TripDescriptor
			* @instance
			*/
			TripDescriptor.prototype.startDate = "";
			/**
			* TripDescriptor scheduleRelationship.
			* @member {transit_realtime.TripDescriptor.ScheduleRelationship} scheduleRelationship
			* @memberof transit_realtime.TripDescriptor
			* @instance
			*/
			TripDescriptor.prototype.scheduleRelationship = 0;
			/**
			* TripDescriptor modifiedTrip.
			* @member {transit_realtime.TripDescriptor.IModifiedTripSelector|null|undefined} modifiedTrip
			* @memberof transit_realtime.TripDescriptor
			* @instance
			*/
			TripDescriptor.prototype.modifiedTrip = null;
			/**
			* Creates a new TripDescriptor instance using the specified properties.
			* @function create
			* @memberof transit_realtime.TripDescriptor
			* @static
			* @param {transit_realtime.ITripDescriptor=} [properties] Properties to set
			* @returns {transit_realtime.TripDescriptor} TripDescriptor instance
			*/
			TripDescriptor.create = function create(properties) {
				return new TripDescriptor(properties);
			};
			/**
			* Encodes the specified TripDescriptor message. Does not implicitly {@link transit_realtime.TripDescriptor.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.TripDescriptor
			* @static
			* @param {transit_realtime.ITripDescriptor} message TripDescriptor message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TripDescriptor.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.tripId != null && Object.hasOwnProperty.call(message, "tripId")) writer.uint32(10).string(message.tripId);
				if (message.startTime != null && Object.hasOwnProperty.call(message, "startTime")) writer.uint32(18).string(message.startTime);
				if (message.startDate != null && Object.hasOwnProperty.call(message, "startDate")) writer.uint32(26).string(message.startDate);
				if (message.scheduleRelationship != null && Object.hasOwnProperty.call(message, "scheduleRelationship")) writer.uint32(32).int32(message.scheduleRelationship);
				if (message.routeId != null && Object.hasOwnProperty.call(message, "routeId")) writer.uint32(42).string(message.routeId);
				if (message.directionId != null && Object.hasOwnProperty.call(message, "directionId")) writer.uint32(48).uint32(message.directionId);
				if (message.modifiedTrip != null && Object.hasOwnProperty.call(message, "modifiedTrip")) $root.transit_realtime.TripDescriptor.ModifiedTripSelector.encode(message.modifiedTrip, writer.uint32(58).fork()).ldelim();
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified TripDescriptor message, length delimited. Does not implicitly {@link transit_realtime.TripDescriptor.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.TripDescriptor
			* @static
			* @param {transit_realtime.ITripDescriptor} message TripDescriptor message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TripDescriptor.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a TripDescriptor message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.TripDescriptor
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.TripDescriptor} TripDescriptor
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TripDescriptor.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TripDescriptor();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							message.tripId = reader.string();
							continue;
						case 5:
							if (wireType !== 2) break;
							message.routeId = reader.string();
							continue;
						case 6:
							if (wireType !== 0) break;
							message.directionId = reader.uint32();
							continue;
						case 2:
							if (wireType !== 2) break;
							message.startTime = reader.string();
							continue;
						case 3:
							if (wireType !== 2) break;
							message.startDate = reader.string();
							continue;
						case 4:
							if (wireType !== 0) break;
							message.scheduleRelationship = reader.int32();
							continue;
						case 7:
							if (wireType !== 2) break;
							message.modifiedTrip = $root.transit_realtime.TripDescriptor.ModifiedTripSelector.decode(reader, reader.uint32(), void 0, _depth + 1, message.modifiedTrip);
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes a TripDescriptor message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.TripDescriptor
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.TripDescriptor} TripDescriptor
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TripDescriptor.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a TripDescriptor message.
			* @function verify
			* @memberof transit_realtime.TripDescriptor
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			TripDescriptor.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.tripId != null && message.hasOwnProperty("tripId")) {
					if (!$util.isString(message.tripId)) return "tripId: string expected";
				}
				if (message.routeId != null && message.hasOwnProperty("routeId")) {
					if (!$util.isString(message.routeId)) return "routeId: string expected";
				}
				if (message.directionId != null && message.hasOwnProperty("directionId")) {
					if (!$util.isInteger(message.directionId)) return "directionId: integer expected";
				}
				if (message.startTime != null && message.hasOwnProperty("startTime")) {
					if (!$util.isString(message.startTime)) return "startTime: string expected";
				}
				if (message.startDate != null && message.hasOwnProperty("startDate")) {
					if (!$util.isString(message.startDate)) return "startDate: string expected";
				}
				if (message.scheduleRelationship != null && message.hasOwnProperty("scheduleRelationship")) switch (message.scheduleRelationship) {
					default: return "scheduleRelationship: enum value expected";
					case 0:
					case 1:
					case 2:
					case 3:
					case 5:
					case 6:
					case 7:
					case 8:
				}
				if (message.modifiedTrip != null && message.hasOwnProperty("modifiedTrip")) {
					var error = $root.transit_realtime.TripDescriptor.ModifiedTripSelector.verify(message.modifiedTrip, _depth + 1);
					if (error) return "modifiedTrip." + error;
				}
				return null;
			};
			/**
			* Creates a TripDescriptor message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.TripDescriptor
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.TripDescriptor} TripDescriptor
			*/
			TripDescriptor.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.TripDescriptor) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.TripDescriptor();
				if (object.tripId != null) message.tripId = String(object.tripId);
				if (object.routeId != null) message.routeId = String(object.routeId);
				if (object.directionId != null) message.directionId = object.directionId >>> 0;
				if (object.startTime != null) message.startTime = String(object.startTime);
				if (object.startDate != null) message.startDate = String(object.startDate);
				switch (object.scheduleRelationship) {
					default:
						if (typeof object.scheduleRelationship === "number") {
							message.scheduleRelationship = object.scheduleRelationship;
							break;
						}
						break;
					case "SCHEDULED":
					case 0:
						message.scheduleRelationship = 0;
						break;
					case "ADDED":
					case 1:
						message.scheduleRelationship = 1;
						break;
					case "UNSCHEDULED":
					case 2:
						message.scheduleRelationship = 2;
						break;
					case "CANCELED":
					case 3:
						message.scheduleRelationship = 3;
						break;
					case "REPLACEMENT":
					case 5:
						message.scheduleRelationship = 5;
						break;
					case "DUPLICATED":
					case 6:
						message.scheduleRelationship = 6;
						break;
					case "DELETED":
					case 7:
						message.scheduleRelationship = 7;
						break;
					case "NEW":
					case 8: message.scheduleRelationship = 8;
				}
				if (object.modifiedTrip != null) {
					if (typeof object.modifiedTrip !== "object") throw TypeError(".transit_realtime.TripDescriptor.modifiedTrip: object expected");
					message.modifiedTrip = $root.transit_realtime.TripDescriptor.ModifiedTripSelector.fromObject(object.modifiedTrip, _depth + 1);
				}
				return message;
			};
			/**
			* Creates a plain object from a TripDescriptor message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.TripDescriptor
			* @static
			* @param {transit_realtime.TripDescriptor} message TripDescriptor
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			TripDescriptor.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.defaults) {
					object.tripId = "";
					object.startTime = "";
					object.startDate = "";
					object.scheduleRelationship = options.enums === String ? "SCHEDULED" : 0;
					object.routeId = "";
					object.directionId = 0;
					object.modifiedTrip = null;
				}
				if (message.tripId != null && message.hasOwnProperty("tripId")) object.tripId = message.tripId;
				if (message.startTime != null && message.hasOwnProperty("startTime")) object.startTime = message.startTime;
				if (message.startDate != null && message.hasOwnProperty("startDate")) object.startDate = message.startDate;
				if (message.scheduleRelationship != null && message.hasOwnProperty("scheduleRelationship")) object.scheduleRelationship = options.enums === String ? $root.transit_realtime.TripDescriptor.ScheduleRelationship[message.scheduleRelationship] === void 0 ? message.scheduleRelationship : $root.transit_realtime.TripDescriptor.ScheduleRelationship[message.scheduleRelationship] : message.scheduleRelationship;
				if (message.routeId != null && message.hasOwnProperty("routeId")) object.routeId = message.routeId;
				if (message.directionId != null && message.hasOwnProperty("directionId")) object.directionId = message.directionId;
				if (message.modifiedTrip != null && message.hasOwnProperty("modifiedTrip")) object.modifiedTrip = $root.transit_realtime.TripDescriptor.ModifiedTripSelector.toObject(message.modifiedTrip, options);
				return object;
			};
			/**
			* Converts this TripDescriptor to JSON.
			* @function toJSON
			* @memberof transit_realtime.TripDescriptor
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			TripDescriptor.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for TripDescriptor
			* @function getTypeUrl
			* @memberof transit_realtime.TripDescriptor
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			TripDescriptor.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.TripDescriptor";
			};
			/**
			* ScheduleRelationship enum.
			* @name transit_realtime.TripDescriptor.ScheduleRelationship
			* @enum {number}
			* @property {number} SCHEDULED=0 SCHEDULED value
			* @property {number} ADDED=1 ADDED value
			* @property {number} UNSCHEDULED=2 UNSCHEDULED value
			* @property {number} CANCELED=3 CANCELED value
			* @property {number} REPLACEMENT=5 REPLACEMENT value
			* @property {number} DUPLICATED=6 DUPLICATED value
			* @property {number} DELETED=7 DELETED value
			* @property {number} NEW=8 NEW value
			*/
			TripDescriptor.ScheduleRelationship = (function() {
				var valuesById = {}, values = Object.create(valuesById);
				values[valuesById[0] = "SCHEDULED"] = 0;
				values[valuesById[1] = "ADDED"] = 1;
				values[valuesById[2] = "UNSCHEDULED"] = 2;
				values[valuesById[3] = "CANCELED"] = 3;
				values[valuesById[5] = "REPLACEMENT"] = 5;
				values[valuesById[6] = "DUPLICATED"] = 6;
				values[valuesById[7] = "DELETED"] = 7;
				values[valuesById[8] = "NEW"] = 8;
				return values;
			})();
			TripDescriptor.ModifiedTripSelector = (function() {
				/**
				* Properties of a ModifiedTripSelector.
				* @memberof transit_realtime.TripDescriptor
				* @interface IModifiedTripSelector
				* @property {string|null} [modificationsId] ModifiedTripSelector modificationsId
				* @property {string|null} [affectedTripId] ModifiedTripSelector affectedTripId
				* @property {string|null} [startTime] ModifiedTripSelector startTime
				* @property {string|null} [startDate] ModifiedTripSelector startDate
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				/**
				* Constructs a new ModifiedTripSelector.
				* @memberof transit_realtime.TripDescriptor
				* @classdesc Represents a ModifiedTripSelector.
				* @implements IModifiedTripSelector
				* @constructor
				* @param {transit_realtime.TripDescriptor.IModifiedTripSelector=} [properties] Properties to set
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				function ModifiedTripSelector(properties) {
					if (properties) {
						for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
					}
				}
				/**
				* ModifiedTripSelector modificationsId.
				* @member {string} modificationsId
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @instance
				*/
				ModifiedTripSelector.prototype.modificationsId = "";
				/**
				* ModifiedTripSelector affectedTripId.
				* @member {string} affectedTripId
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @instance
				*/
				ModifiedTripSelector.prototype.affectedTripId = "";
				/**
				* ModifiedTripSelector startTime.
				* @member {string} startTime
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @instance
				*/
				ModifiedTripSelector.prototype.startTime = "";
				/**
				* ModifiedTripSelector startDate.
				* @member {string} startDate
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @instance
				*/
				ModifiedTripSelector.prototype.startDate = "";
				/**
				* Creates a new ModifiedTripSelector instance using the specified properties.
				* @function create
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @static
				* @param {transit_realtime.TripDescriptor.IModifiedTripSelector=} [properties] Properties to set
				* @returns {transit_realtime.TripDescriptor.ModifiedTripSelector} ModifiedTripSelector instance
				*/
				ModifiedTripSelector.create = function create(properties) {
					return new ModifiedTripSelector(properties);
				};
				/**
				* Encodes the specified ModifiedTripSelector message. Does not implicitly {@link transit_realtime.TripDescriptor.ModifiedTripSelector.verify|verify} messages.
				* @function encode
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @static
				* @param {transit_realtime.TripDescriptor.IModifiedTripSelector} message ModifiedTripSelector message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				ModifiedTripSelector.encode = function encode(message, writer) {
					if (!writer) writer = $Writer.create();
					if (message.modificationsId != null && Object.hasOwnProperty.call(message, "modificationsId")) writer.uint32(10).string(message.modificationsId);
					if (message.affectedTripId != null && Object.hasOwnProperty.call(message, "affectedTripId")) writer.uint32(18).string(message.affectedTripId);
					if (message.startTime != null && Object.hasOwnProperty.call(message, "startTime")) writer.uint32(26).string(message.startTime);
					if (message.startDate != null && Object.hasOwnProperty.call(message, "startDate")) writer.uint32(34).string(message.startDate);
					if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
					return writer;
				};
				/**
				* Encodes the specified ModifiedTripSelector message, length delimited. Does not implicitly {@link transit_realtime.TripDescriptor.ModifiedTripSelector.verify|verify} messages.
				* @function encodeDelimited
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @static
				* @param {transit_realtime.TripDescriptor.IModifiedTripSelector} message ModifiedTripSelector message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				ModifiedTripSelector.encodeDelimited = function encodeDelimited(message, writer) {
					return this.encode(message, writer).ldelim();
				};
				/**
				* Decodes a ModifiedTripSelector message from the specified reader or buffer.
				* @function decode
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @param {number} [length] Message length if known beforehand
				* @returns {transit_realtime.TripDescriptor.ModifiedTripSelector} ModifiedTripSelector
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				ModifiedTripSelector.decode = function decode(reader, length, _end, _depth, _target) {
					if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
					if (_depth === void 0) _depth = 0;
					if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
					var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TripDescriptor.ModifiedTripSelector();
					while (reader.pos < end) {
						var start = reader.pos;
						var tag = reader.tag();
						if (tag === _end) {
							_end = void 0;
							break;
						}
						var wireType = tag & 7;
						switch (tag >>>= 3) {
							case 1:
								if (wireType !== 2) break;
								message.modificationsId = reader.string();
								continue;
							case 2:
								if (wireType !== 2) break;
								message.affectedTripId = reader.string();
								continue;
							case 3:
								if (wireType !== 2) break;
								message.startTime = reader.string();
								continue;
							case 4:
								if (wireType !== 2) break;
								message.startDate = reader.string();
								continue;
						}
						reader.skipType(wireType, _depth, tag);
						$util.makeProp(message, "$unknowns", false);
						(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
					}
					if (_end !== void 0) throw Error("missing end group");
					return message;
				};
				/**
				* Decodes a ModifiedTripSelector message from the specified reader or buffer, length delimited.
				* @function decodeDelimited
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @returns {transit_realtime.TripDescriptor.ModifiedTripSelector} ModifiedTripSelector
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				ModifiedTripSelector.decodeDelimited = function decodeDelimited(reader) {
					if (!(reader instanceof $Reader)) reader = new $Reader(reader);
					return this.decode(reader, reader.uint32());
				};
				/**
				* Verifies a ModifiedTripSelector message.
				* @function verify
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @static
				* @param {Object.<string,*>} message Plain object to verify
				* @returns {string|null} `null` if valid, otherwise the reason why it is not
				*/
				ModifiedTripSelector.verify = function verify(message, _depth) {
					if (typeof message !== "object" || message === null) return "object expected";
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) return "max depth exceeded";
					if (message.modificationsId != null && message.hasOwnProperty("modificationsId")) {
						if (!$util.isString(message.modificationsId)) return "modificationsId: string expected";
					}
					if (message.affectedTripId != null && message.hasOwnProperty("affectedTripId")) {
						if (!$util.isString(message.affectedTripId)) return "affectedTripId: string expected";
					}
					if (message.startTime != null && message.hasOwnProperty("startTime")) {
						if (!$util.isString(message.startTime)) return "startTime: string expected";
					}
					if (message.startDate != null && message.hasOwnProperty("startDate")) {
						if (!$util.isString(message.startDate)) return "startDate: string expected";
					}
					return null;
				};
				/**
				* Creates a ModifiedTripSelector message from a plain object. Also converts values to their respective internal types.
				* @function fromObject
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @static
				* @param {Object.<string,*>} object Plain object
				* @returns {transit_realtime.TripDescriptor.ModifiedTripSelector} ModifiedTripSelector
				*/
				ModifiedTripSelector.fromObject = function fromObject(object, _depth) {
					if (object instanceof $root.transit_realtime.TripDescriptor.ModifiedTripSelector) return object;
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
					var message = new $root.transit_realtime.TripDescriptor.ModifiedTripSelector();
					if (object.modificationsId != null) message.modificationsId = String(object.modificationsId);
					if (object.affectedTripId != null) message.affectedTripId = String(object.affectedTripId);
					if (object.startTime != null) message.startTime = String(object.startTime);
					if (object.startDate != null) message.startDate = String(object.startDate);
					return message;
				};
				/**
				* Creates a plain object from a ModifiedTripSelector message. Also converts values to other types if specified.
				* @function toObject
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @static
				* @param {transit_realtime.TripDescriptor.ModifiedTripSelector} message ModifiedTripSelector
				* @param {$protobuf.IConversionOptions} [options] Conversion options
				* @returns {Object.<string,*>} Plain object
				*/
				ModifiedTripSelector.toObject = function toObject(message, options) {
					if (!options) options = {};
					var object = {};
					if (options.defaults) {
						object.modificationsId = "";
						object.affectedTripId = "";
						object.startTime = "";
						object.startDate = "";
					}
					if (message.modificationsId != null && message.hasOwnProperty("modificationsId")) object.modificationsId = message.modificationsId;
					if (message.affectedTripId != null && message.hasOwnProperty("affectedTripId")) object.affectedTripId = message.affectedTripId;
					if (message.startTime != null && message.hasOwnProperty("startTime")) object.startTime = message.startTime;
					if (message.startDate != null && message.hasOwnProperty("startDate")) object.startDate = message.startDate;
					return object;
				};
				/**
				* Converts this ModifiedTripSelector to JSON.
				* @function toJSON
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @instance
				* @returns {Object.<string,*>} JSON object
				*/
				ModifiedTripSelector.prototype.toJSON = function toJSON() {
					return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
				};
				/**
				* Gets the type url for ModifiedTripSelector
				* @function getTypeUrl
				* @memberof transit_realtime.TripDescriptor.ModifiedTripSelector
				* @static
				* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
				* @returns {string} The type url
				*/
				ModifiedTripSelector.getTypeUrl = function getTypeUrl(prefix) {
					if (prefix === void 0) prefix = "type.googleapis.com";
					return prefix + "/transit_realtime.TripDescriptor.ModifiedTripSelector";
				};
				return ModifiedTripSelector;
			})();
			return TripDescriptor;
		})();
		transit_realtime.VehicleDescriptor = (function() {
			/**
			* Properties of a VehicleDescriptor.
			* @memberof transit_realtime
			* @interface IVehicleDescriptor
			* @property {string|null} [id] VehicleDescriptor id
			* @property {string|null} [label] VehicleDescriptor label
			* @property {string|null} [licensePlate] VehicleDescriptor licensePlate
			* @property {transit_realtime.VehicleDescriptor.WheelchairAccessible|null} [wheelchairAccessible] VehicleDescriptor wheelchairAccessible
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new VehicleDescriptor.
			* @memberof transit_realtime
			* @classdesc Represents a VehicleDescriptor.
			* @implements IVehicleDescriptor
			* @constructor
			* @param {transit_realtime.IVehicleDescriptor=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function VehicleDescriptor(properties) {
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* VehicleDescriptor id.
			* @member {string} id
			* @memberof transit_realtime.VehicleDescriptor
			* @instance
			*/
			VehicleDescriptor.prototype.id = "";
			/**
			* VehicleDescriptor label.
			* @member {string} label
			* @memberof transit_realtime.VehicleDescriptor
			* @instance
			*/
			VehicleDescriptor.prototype.label = "";
			/**
			* VehicleDescriptor licensePlate.
			* @member {string} licensePlate
			* @memberof transit_realtime.VehicleDescriptor
			* @instance
			*/
			VehicleDescriptor.prototype.licensePlate = "";
			/**
			* VehicleDescriptor wheelchairAccessible.
			* @member {transit_realtime.VehicleDescriptor.WheelchairAccessible} wheelchairAccessible
			* @memberof transit_realtime.VehicleDescriptor
			* @instance
			*/
			VehicleDescriptor.prototype.wheelchairAccessible = 0;
			/**
			* Creates a new VehicleDescriptor instance using the specified properties.
			* @function create
			* @memberof transit_realtime.VehicleDescriptor
			* @static
			* @param {transit_realtime.IVehicleDescriptor=} [properties] Properties to set
			* @returns {transit_realtime.VehicleDescriptor} VehicleDescriptor instance
			*/
			VehicleDescriptor.create = function create(properties) {
				return new VehicleDescriptor(properties);
			};
			/**
			* Encodes the specified VehicleDescriptor message. Does not implicitly {@link transit_realtime.VehicleDescriptor.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.VehicleDescriptor
			* @static
			* @param {transit_realtime.IVehicleDescriptor} message VehicleDescriptor message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			VehicleDescriptor.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.id != null && Object.hasOwnProperty.call(message, "id")) writer.uint32(10).string(message.id);
				if (message.label != null && Object.hasOwnProperty.call(message, "label")) writer.uint32(18).string(message.label);
				if (message.licensePlate != null && Object.hasOwnProperty.call(message, "licensePlate")) writer.uint32(26).string(message.licensePlate);
				if (message.wheelchairAccessible != null && Object.hasOwnProperty.call(message, "wheelchairAccessible")) writer.uint32(32).int32(message.wheelchairAccessible);
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified VehicleDescriptor message, length delimited. Does not implicitly {@link transit_realtime.VehicleDescriptor.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.VehicleDescriptor
			* @static
			* @param {transit_realtime.IVehicleDescriptor} message VehicleDescriptor message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			VehicleDescriptor.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a VehicleDescriptor message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.VehicleDescriptor
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.VehicleDescriptor} VehicleDescriptor
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			VehicleDescriptor.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.VehicleDescriptor();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							message.id = reader.string();
							continue;
						case 2:
							if (wireType !== 2) break;
							message.label = reader.string();
							continue;
						case 3:
							if (wireType !== 2) break;
							message.licensePlate = reader.string();
							continue;
						case 4:
							if (wireType !== 0) break;
							message.wheelchairAccessible = reader.int32();
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes a VehicleDescriptor message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.VehicleDescriptor
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.VehicleDescriptor} VehicleDescriptor
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			VehicleDescriptor.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a VehicleDescriptor message.
			* @function verify
			* @memberof transit_realtime.VehicleDescriptor
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			VehicleDescriptor.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.id != null && message.hasOwnProperty("id")) {
					if (!$util.isString(message.id)) return "id: string expected";
				}
				if (message.label != null && message.hasOwnProperty("label")) {
					if (!$util.isString(message.label)) return "label: string expected";
				}
				if (message.licensePlate != null && message.hasOwnProperty("licensePlate")) {
					if (!$util.isString(message.licensePlate)) return "licensePlate: string expected";
				}
				if (message.wheelchairAccessible != null && message.hasOwnProperty("wheelchairAccessible")) switch (message.wheelchairAccessible) {
					default: return "wheelchairAccessible: enum value expected";
					case 0:
					case 1:
					case 2:
					case 3:
				}
				return null;
			};
			/**
			* Creates a VehicleDescriptor message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.VehicleDescriptor
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.VehicleDescriptor} VehicleDescriptor
			*/
			VehicleDescriptor.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.VehicleDescriptor) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.VehicleDescriptor();
				if (object.id != null) message.id = String(object.id);
				if (object.label != null) message.label = String(object.label);
				if (object.licensePlate != null) message.licensePlate = String(object.licensePlate);
				switch (object.wheelchairAccessible) {
					default:
						if (typeof object.wheelchairAccessible === "number") {
							message.wheelchairAccessible = object.wheelchairAccessible;
							break;
						}
						break;
					case "NO_VALUE":
					case 0:
						message.wheelchairAccessible = 0;
						break;
					case "UNKNOWN":
					case 1:
						message.wheelchairAccessible = 1;
						break;
					case "WHEELCHAIR_ACCESSIBLE":
					case 2:
						message.wheelchairAccessible = 2;
						break;
					case "WHEELCHAIR_INACCESSIBLE":
					case 3: message.wheelchairAccessible = 3;
				}
				return message;
			};
			/**
			* Creates a plain object from a VehicleDescriptor message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.VehicleDescriptor
			* @static
			* @param {transit_realtime.VehicleDescriptor} message VehicleDescriptor
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			VehicleDescriptor.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.defaults) {
					object.id = "";
					object.label = "";
					object.licensePlate = "";
					object.wheelchairAccessible = options.enums === String ? "NO_VALUE" : 0;
				}
				if (message.id != null && message.hasOwnProperty("id")) object.id = message.id;
				if (message.label != null && message.hasOwnProperty("label")) object.label = message.label;
				if (message.licensePlate != null && message.hasOwnProperty("licensePlate")) object.licensePlate = message.licensePlate;
				if (message.wheelchairAccessible != null && message.hasOwnProperty("wheelchairAccessible")) object.wheelchairAccessible = options.enums === String ? $root.transit_realtime.VehicleDescriptor.WheelchairAccessible[message.wheelchairAccessible] === void 0 ? message.wheelchairAccessible : $root.transit_realtime.VehicleDescriptor.WheelchairAccessible[message.wheelchairAccessible] : message.wheelchairAccessible;
				return object;
			};
			/**
			* Converts this VehicleDescriptor to JSON.
			* @function toJSON
			* @memberof transit_realtime.VehicleDescriptor
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			VehicleDescriptor.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for VehicleDescriptor
			* @function getTypeUrl
			* @memberof transit_realtime.VehicleDescriptor
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			VehicleDescriptor.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.VehicleDescriptor";
			};
			/**
			* WheelchairAccessible enum.
			* @name transit_realtime.VehicleDescriptor.WheelchairAccessible
			* @enum {number}
			* @property {number} NO_VALUE=0 NO_VALUE value
			* @property {number} UNKNOWN=1 UNKNOWN value
			* @property {number} WHEELCHAIR_ACCESSIBLE=2 WHEELCHAIR_ACCESSIBLE value
			* @property {number} WHEELCHAIR_INACCESSIBLE=3 WHEELCHAIR_INACCESSIBLE value
			*/
			VehicleDescriptor.WheelchairAccessible = (function() {
				var valuesById = {}, values = Object.create(valuesById);
				values[valuesById[0] = "NO_VALUE"] = 0;
				values[valuesById[1] = "UNKNOWN"] = 1;
				values[valuesById[2] = "WHEELCHAIR_ACCESSIBLE"] = 2;
				values[valuesById[3] = "WHEELCHAIR_INACCESSIBLE"] = 3;
				return values;
			})();
			return VehicleDescriptor;
		})();
		transit_realtime.EntitySelector = (function() {
			/**
			* Properties of an EntitySelector.
			* @memberof transit_realtime
			* @interface IEntitySelector
			* @property {string|null} [agencyId] EntitySelector agencyId
			* @property {string|null} [routeId] EntitySelector routeId
			* @property {number|null} [routeType] EntitySelector routeType
			* @property {transit_realtime.ITripDescriptor|null} [trip] EntitySelector trip
			* @property {string|null} [stopId] EntitySelector stopId
			* @property {number|null} [directionId] EntitySelector directionId
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new EntitySelector.
			* @memberof transit_realtime
			* @classdesc Represents an EntitySelector.
			* @implements IEntitySelector
			* @constructor
			* @param {transit_realtime.IEntitySelector=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function EntitySelector(properties) {
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* EntitySelector agencyId.
			* @member {string} agencyId
			* @memberof transit_realtime.EntitySelector
			* @instance
			*/
			EntitySelector.prototype.agencyId = "";
			/**
			* EntitySelector routeId.
			* @member {string} routeId
			* @memberof transit_realtime.EntitySelector
			* @instance
			*/
			EntitySelector.prototype.routeId = "";
			/**
			* EntitySelector routeType.
			* @member {number} routeType
			* @memberof transit_realtime.EntitySelector
			* @instance
			*/
			EntitySelector.prototype.routeType = 0;
			/**
			* EntitySelector trip.
			* @member {transit_realtime.ITripDescriptor|null|undefined} trip
			* @memberof transit_realtime.EntitySelector
			* @instance
			*/
			EntitySelector.prototype.trip = null;
			/**
			* EntitySelector stopId.
			* @member {string} stopId
			* @memberof transit_realtime.EntitySelector
			* @instance
			*/
			EntitySelector.prototype.stopId = "";
			/**
			* EntitySelector directionId.
			* @member {number} directionId
			* @memberof transit_realtime.EntitySelector
			* @instance
			*/
			EntitySelector.prototype.directionId = 0;
			/**
			* Creates a new EntitySelector instance using the specified properties.
			* @function create
			* @memberof transit_realtime.EntitySelector
			* @static
			* @param {transit_realtime.IEntitySelector=} [properties] Properties to set
			* @returns {transit_realtime.EntitySelector} EntitySelector instance
			*/
			EntitySelector.create = function create(properties) {
				return new EntitySelector(properties);
			};
			/**
			* Encodes the specified EntitySelector message. Does not implicitly {@link transit_realtime.EntitySelector.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.EntitySelector
			* @static
			* @param {transit_realtime.IEntitySelector} message EntitySelector message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			EntitySelector.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.agencyId != null && Object.hasOwnProperty.call(message, "agencyId")) writer.uint32(10).string(message.agencyId);
				if (message.routeId != null && Object.hasOwnProperty.call(message, "routeId")) writer.uint32(18).string(message.routeId);
				if (message.routeType != null && Object.hasOwnProperty.call(message, "routeType")) writer.uint32(24).int32(message.routeType);
				if (message.trip != null && Object.hasOwnProperty.call(message, "trip")) $root.transit_realtime.TripDescriptor.encode(message.trip, writer.uint32(34).fork()).ldelim();
				if (message.stopId != null && Object.hasOwnProperty.call(message, "stopId")) writer.uint32(42).string(message.stopId);
				if (message.directionId != null && Object.hasOwnProperty.call(message, "directionId")) writer.uint32(48).uint32(message.directionId);
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified EntitySelector message, length delimited. Does not implicitly {@link transit_realtime.EntitySelector.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.EntitySelector
			* @static
			* @param {transit_realtime.IEntitySelector} message EntitySelector message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			EntitySelector.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes an EntitySelector message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.EntitySelector
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.EntitySelector} EntitySelector
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			EntitySelector.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.EntitySelector();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							message.agencyId = reader.string();
							continue;
						case 2:
							if (wireType !== 2) break;
							message.routeId = reader.string();
							continue;
						case 3:
							if (wireType !== 0) break;
							message.routeType = reader.int32();
							continue;
						case 4:
							if (wireType !== 2) break;
							message.trip = $root.transit_realtime.TripDescriptor.decode(reader, reader.uint32(), void 0, _depth + 1, message.trip);
							continue;
						case 5:
							if (wireType !== 2) break;
							message.stopId = reader.string();
							continue;
						case 6:
							if (wireType !== 0) break;
							message.directionId = reader.uint32();
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes an EntitySelector message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.EntitySelector
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.EntitySelector} EntitySelector
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			EntitySelector.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies an EntitySelector message.
			* @function verify
			* @memberof transit_realtime.EntitySelector
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			EntitySelector.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.agencyId != null && message.hasOwnProperty("agencyId")) {
					if (!$util.isString(message.agencyId)) return "agencyId: string expected";
				}
				if (message.routeId != null && message.hasOwnProperty("routeId")) {
					if (!$util.isString(message.routeId)) return "routeId: string expected";
				}
				if (message.routeType != null && message.hasOwnProperty("routeType")) {
					if (!$util.isInteger(message.routeType)) return "routeType: integer expected";
				}
				if (message.trip != null && message.hasOwnProperty("trip")) {
					var error = $root.transit_realtime.TripDescriptor.verify(message.trip, _depth + 1);
					if (error) return "trip." + error;
				}
				if (message.stopId != null && message.hasOwnProperty("stopId")) {
					if (!$util.isString(message.stopId)) return "stopId: string expected";
				}
				if (message.directionId != null && message.hasOwnProperty("directionId")) {
					if (!$util.isInteger(message.directionId)) return "directionId: integer expected";
				}
				return null;
			};
			/**
			* Creates an EntitySelector message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.EntitySelector
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.EntitySelector} EntitySelector
			*/
			EntitySelector.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.EntitySelector) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.EntitySelector();
				if (object.agencyId != null) message.agencyId = String(object.agencyId);
				if (object.routeId != null) message.routeId = String(object.routeId);
				if (object.routeType != null) message.routeType = object.routeType | 0;
				if (object.trip != null) {
					if (typeof object.trip !== "object") throw TypeError(".transit_realtime.EntitySelector.trip: object expected");
					message.trip = $root.transit_realtime.TripDescriptor.fromObject(object.trip, _depth + 1);
				}
				if (object.stopId != null) message.stopId = String(object.stopId);
				if (object.directionId != null) message.directionId = object.directionId >>> 0;
				return message;
			};
			/**
			* Creates a plain object from an EntitySelector message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.EntitySelector
			* @static
			* @param {transit_realtime.EntitySelector} message EntitySelector
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			EntitySelector.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.defaults) {
					object.agencyId = "";
					object.routeId = "";
					object.routeType = 0;
					object.trip = null;
					object.stopId = "";
					object.directionId = 0;
				}
				if (message.agencyId != null && message.hasOwnProperty("agencyId")) object.agencyId = message.agencyId;
				if (message.routeId != null && message.hasOwnProperty("routeId")) object.routeId = message.routeId;
				if (message.routeType != null && message.hasOwnProperty("routeType")) object.routeType = message.routeType;
				if (message.trip != null && message.hasOwnProperty("trip")) object.trip = $root.transit_realtime.TripDescriptor.toObject(message.trip, options);
				if (message.stopId != null && message.hasOwnProperty("stopId")) object.stopId = message.stopId;
				if (message.directionId != null && message.hasOwnProperty("directionId")) object.directionId = message.directionId;
				return object;
			};
			/**
			* Converts this EntitySelector to JSON.
			* @function toJSON
			* @memberof transit_realtime.EntitySelector
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			EntitySelector.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for EntitySelector
			* @function getTypeUrl
			* @memberof transit_realtime.EntitySelector
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			EntitySelector.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.EntitySelector";
			};
			return EntitySelector;
		})();
		transit_realtime.TranslatedString = (function() {
			/**
			* Properties of a TranslatedString.
			* @memberof transit_realtime
			* @interface ITranslatedString
			* @property {Array.<transit_realtime.TranslatedString.ITranslation>|null} [translation] TranslatedString translation
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new TranslatedString.
			* @memberof transit_realtime
			* @classdesc Represents a TranslatedString.
			* @implements ITranslatedString
			* @constructor
			* @param {transit_realtime.ITranslatedString=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function TranslatedString(properties) {
				this.translation = [];
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* TranslatedString translation.
			* @member {Array.<transit_realtime.TranslatedString.ITranslation>} translation
			* @memberof transit_realtime.TranslatedString
			* @instance
			*/
			TranslatedString.prototype.translation = $util.emptyArray;
			/**
			* Creates a new TranslatedString instance using the specified properties.
			* @function create
			* @memberof transit_realtime.TranslatedString
			* @static
			* @param {transit_realtime.ITranslatedString=} [properties] Properties to set
			* @returns {transit_realtime.TranslatedString} TranslatedString instance
			*/
			TranslatedString.create = function create(properties) {
				return new TranslatedString(properties);
			};
			/**
			* Encodes the specified TranslatedString message. Does not implicitly {@link transit_realtime.TranslatedString.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.TranslatedString
			* @static
			* @param {transit_realtime.ITranslatedString} message TranslatedString message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TranslatedString.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.translation != null && message.translation.length) for (var i = 0; i < message.translation.length; ++i) $root.transit_realtime.TranslatedString.Translation.encode(message.translation[i], writer.uint32(10).fork()).ldelim();
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified TranslatedString message, length delimited. Does not implicitly {@link transit_realtime.TranslatedString.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.TranslatedString
			* @static
			* @param {transit_realtime.ITranslatedString} message TranslatedString message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TranslatedString.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a TranslatedString message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.TranslatedString
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.TranslatedString} TranslatedString
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TranslatedString.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TranslatedString();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							if (!(message.translation && message.translation.length)) message.translation = [];
							message.translation.push($root.transit_realtime.TranslatedString.Translation.decode(reader, reader.uint32(), void 0, _depth + 1));
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes a TranslatedString message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.TranslatedString
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.TranslatedString} TranslatedString
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TranslatedString.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a TranslatedString message.
			* @function verify
			* @memberof transit_realtime.TranslatedString
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			TranslatedString.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.translation != null && message.hasOwnProperty("translation")) {
					if (!Array.isArray(message.translation)) return "translation: array expected";
					for (var i = 0; i < message.translation.length; ++i) {
						var error = $root.transit_realtime.TranslatedString.Translation.verify(message.translation[i], _depth + 1);
						if (error) return "translation." + error;
					}
				}
				return null;
			};
			/**
			* Creates a TranslatedString message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.TranslatedString
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.TranslatedString} TranslatedString
			*/
			TranslatedString.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.TranslatedString) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.TranslatedString();
				if (object.translation) {
					if (!Array.isArray(object.translation)) throw TypeError(".transit_realtime.TranslatedString.translation: array expected");
					message.translation = Array(object.translation.length);
					for (var i = 0; i < object.translation.length; ++i) {
						if (typeof object.translation[i] !== "object") throw TypeError(".transit_realtime.TranslatedString.translation: object expected");
						message.translation[i] = $root.transit_realtime.TranslatedString.Translation.fromObject(object.translation[i], _depth + 1);
					}
				}
				return message;
			};
			/**
			* Creates a plain object from a TranslatedString message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.TranslatedString
			* @static
			* @param {transit_realtime.TranslatedString} message TranslatedString
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			TranslatedString.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.arrays || options.defaults) object.translation = [];
				if (message.translation && message.translation.length) {
					object.translation = Array(message.translation.length);
					for (var j = 0; j < message.translation.length; ++j) object.translation[j] = $root.transit_realtime.TranslatedString.Translation.toObject(message.translation[j], options);
				}
				return object;
			};
			/**
			* Converts this TranslatedString to JSON.
			* @function toJSON
			* @memberof transit_realtime.TranslatedString
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			TranslatedString.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for TranslatedString
			* @function getTypeUrl
			* @memberof transit_realtime.TranslatedString
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			TranslatedString.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.TranslatedString";
			};
			TranslatedString.Translation = (function() {
				/**
				* Properties of a Translation.
				* @memberof transit_realtime.TranslatedString
				* @interface ITranslation
				* @property {string} text Translation text
				* @property {string|null} [language] Translation language
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				/**
				* Constructs a new Translation.
				* @memberof transit_realtime.TranslatedString
				* @classdesc Represents a Translation.
				* @implements ITranslation
				* @constructor
				* @param {transit_realtime.TranslatedString.ITranslation=} [properties] Properties to set
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				function Translation(properties) {
					if (properties) {
						for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
					}
				}
				/**
				* Translation text.
				* @member {string} text
				* @memberof transit_realtime.TranslatedString.Translation
				* @instance
				*/
				Translation.prototype.text = "";
				/**
				* Translation language.
				* @member {string} language
				* @memberof transit_realtime.TranslatedString.Translation
				* @instance
				*/
				Translation.prototype.language = "";
				/**
				* Creates a new Translation instance using the specified properties.
				* @function create
				* @memberof transit_realtime.TranslatedString.Translation
				* @static
				* @param {transit_realtime.TranslatedString.ITranslation=} [properties] Properties to set
				* @returns {transit_realtime.TranslatedString.Translation} Translation instance
				*/
				Translation.create = function create(properties) {
					return new Translation(properties);
				};
				/**
				* Encodes the specified Translation message. Does not implicitly {@link transit_realtime.TranslatedString.Translation.verify|verify} messages.
				* @function encode
				* @memberof transit_realtime.TranslatedString.Translation
				* @static
				* @param {transit_realtime.TranslatedString.ITranslation} message Translation message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				Translation.encode = function encode(message, writer) {
					if (!writer) writer = $Writer.create();
					writer.uint32(10).string(message.text);
					if (message.language != null && Object.hasOwnProperty.call(message, "language")) writer.uint32(18).string(message.language);
					if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
					return writer;
				};
				/**
				* Encodes the specified Translation message, length delimited. Does not implicitly {@link transit_realtime.TranslatedString.Translation.verify|verify} messages.
				* @function encodeDelimited
				* @memberof transit_realtime.TranslatedString.Translation
				* @static
				* @param {transit_realtime.TranslatedString.ITranslation} message Translation message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				Translation.encodeDelimited = function encodeDelimited(message, writer) {
					return this.encode(message, writer).ldelim();
				};
				/**
				* Decodes a Translation message from the specified reader or buffer.
				* @function decode
				* @memberof transit_realtime.TranslatedString.Translation
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @param {number} [length] Message length if known beforehand
				* @returns {transit_realtime.TranslatedString.Translation} Translation
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				Translation.decode = function decode(reader, length, _end, _depth, _target) {
					if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
					if (_depth === void 0) _depth = 0;
					if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
					var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TranslatedString.Translation();
					while (reader.pos < end) {
						var start = reader.pos;
						var tag = reader.tag();
						if (tag === _end) {
							_end = void 0;
							break;
						}
						var wireType = tag & 7;
						switch (tag >>>= 3) {
							case 1:
								if (wireType !== 2) break;
								message.text = reader.string();
								continue;
							case 2:
								if (wireType !== 2) break;
								message.language = reader.string();
								continue;
						}
						reader.skipType(wireType, _depth, tag);
						$util.makeProp(message, "$unknowns", false);
						(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
					}
					if (_end !== void 0) throw Error("missing end group");
					if (!message.hasOwnProperty("text")) throw $util.ProtocolError("missing required 'text'", { instance: message });
					return message;
				};
				/**
				* Decodes a Translation message from the specified reader or buffer, length delimited.
				* @function decodeDelimited
				* @memberof transit_realtime.TranslatedString.Translation
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @returns {transit_realtime.TranslatedString.Translation} Translation
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				Translation.decodeDelimited = function decodeDelimited(reader) {
					if (!(reader instanceof $Reader)) reader = new $Reader(reader);
					return this.decode(reader, reader.uint32());
				};
				/**
				* Verifies a Translation message.
				* @function verify
				* @memberof transit_realtime.TranslatedString.Translation
				* @static
				* @param {Object.<string,*>} message Plain object to verify
				* @returns {string|null} `null` if valid, otherwise the reason why it is not
				*/
				Translation.verify = function verify(message, _depth) {
					if (typeof message !== "object" || message === null) return "object expected";
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) return "max depth exceeded";
					if (!$util.isString(message.text)) return "text: string expected";
					if (message.language != null && message.hasOwnProperty("language")) {
						if (!$util.isString(message.language)) return "language: string expected";
					}
					return null;
				};
				/**
				* Creates a Translation message from a plain object. Also converts values to their respective internal types.
				* @function fromObject
				* @memberof transit_realtime.TranslatedString.Translation
				* @static
				* @param {Object.<string,*>} object Plain object
				* @returns {transit_realtime.TranslatedString.Translation} Translation
				*/
				Translation.fromObject = function fromObject(object, _depth) {
					if (object instanceof $root.transit_realtime.TranslatedString.Translation) return object;
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
					var message = new $root.transit_realtime.TranslatedString.Translation();
					if (object.text != null) message.text = String(object.text);
					if (object.language != null) message.language = String(object.language);
					return message;
				};
				/**
				* Creates a plain object from a Translation message. Also converts values to other types if specified.
				* @function toObject
				* @memberof transit_realtime.TranslatedString.Translation
				* @static
				* @param {transit_realtime.TranslatedString.Translation} message Translation
				* @param {$protobuf.IConversionOptions} [options] Conversion options
				* @returns {Object.<string,*>} Plain object
				*/
				Translation.toObject = function toObject(message, options) {
					if (!options) options = {};
					var object = {};
					if (options.defaults) {
						object.text = "";
						object.language = "";
					}
					if (message.text != null && message.hasOwnProperty("text")) object.text = message.text;
					if (message.language != null && message.hasOwnProperty("language")) object.language = message.language;
					return object;
				};
				/**
				* Converts this Translation to JSON.
				* @function toJSON
				* @memberof transit_realtime.TranslatedString.Translation
				* @instance
				* @returns {Object.<string,*>} JSON object
				*/
				Translation.prototype.toJSON = function toJSON() {
					return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
				};
				/**
				* Gets the type url for Translation
				* @function getTypeUrl
				* @memberof transit_realtime.TranslatedString.Translation
				* @static
				* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
				* @returns {string} The type url
				*/
				Translation.getTypeUrl = function getTypeUrl(prefix) {
					if (prefix === void 0) prefix = "type.googleapis.com";
					return prefix + "/transit_realtime.TranslatedString.Translation";
				};
				return Translation;
			})();
			return TranslatedString;
		})();
		transit_realtime.TranslatedImage = (function() {
			/**
			* Properties of a TranslatedImage.
			* @memberof transit_realtime
			* @interface ITranslatedImage
			* @property {Array.<transit_realtime.TranslatedImage.ILocalizedImage>|null} [localizedImage] TranslatedImage localizedImage
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new TranslatedImage.
			* @memberof transit_realtime
			* @classdesc Represents a TranslatedImage.
			* @implements ITranslatedImage
			* @constructor
			* @param {transit_realtime.ITranslatedImage=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function TranslatedImage(properties) {
				this.localizedImage = [];
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* TranslatedImage localizedImage.
			* @member {Array.<transit_realtime.TranslatedImage.ILocalizedImage>} localizedImage
			* @memberof transit_realtime.TranslatedImage
			* @instance
			*/
			TranslatedImage.prototype.localizedImage = $util.emptyArray;
			/**
			* Creates a new TranslatedImage instance using the specified properties.
			* @function create
			* @memberof transit_realtime.TranslatedImage
			* @static
			* @param {transit_realtime.ITranslatedImage=} [properties] Properties to set
			* @returns {transit_realtime.TranslatedImage} TranslatedImage instance
			*/
			TranslatedImage.create = function create(properties) {
				return new TranslatedImage(properties);
			};
			/**
			* Encodes the specified TranslatedImage message. Does not implicitly {@link transit_realtime.TranslatedImage.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.TranslatedImage
			* @static
			* @param {transit_realtime.ITranslatedImage} message TranslatedImage message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TranslatedImage.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.localizedImage != null && message.localizedImage.length) for (var i = 0; i < message.localizedImage.length; ++i) $root.transit_realtime.TranslatedImage.LocalizedImage.encode(message.localizedImage[i], writer.uint32(10).fork()).ldelim();
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified TranslatedImage message, length delimited. Does not implicitly {@link transit_realtime.TranslatedImage.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.TranslatedImage
			* @static
			* @param {transit_realtime.ITranslatedImage} message TranslatedImage message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TranslatedImage.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a TranslatedImage message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.TranslatedImage
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.TranslatedImage} TranslatedImage
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TranslatedImage.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TranslatedImage();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							if (!(message.localizedImage && message.localizedImage.length)) message.localizedImage = [];
							message.localizedImage.push($root.transit_realtime.TranslatedImage.LocalizedImage.decode(reader, reader.uint32(), void 0, _depth + 1));
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes a TranslatedImage message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.TranslatedImage
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.TranslatedImage} TranslatedImage
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TranslatedImage.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a TranslatedImage message.
			* @function verify
			* @memberof transit_realtime.TranslatedImage
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			TranslatedImage.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.localizedImage != null && message.hasOwnProperty("localizedImage")) {
					if (!Array.isArray(message.localizedImage)) return "localizedImage: array expected";
					for (var i = 0; i < message.localizedImage.length; ++i) {
						var error = $root.transit_realtime.TranslatedImage.LocalizedImage.verify(message.localizedImage[i], _depth + 1);
						if (error) return "localizedImage." + error;
					}
				}
				return null;
			};
			/**
			* Creates a TranslatedImage message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.TranslatedImage
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.TranslatedImage} TranslatedImage
			*/
			TranslatedImage.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.TranslatedImage) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.TranslatedImage();
				if (object.localizedImage) {
					if (!Array.isArray(object.localizedImage)) throw TypeError(".transit_realtime.TranslatedImage.localizedImage: array expected");
					message.localizedImage = Array(object.localizedImage.length);
					for (var i = 0; i < object.localizedImage.length; ++i) {
						if (typeof object.localizedImage[i] !== "object") throw TypeError(".transit_realtime.TranslatedImage.localizedImage: object expected");
						message.localizedImage[i] = $root.transit_realtime.TranslatedImage.LocalizedImage.fromObject(object.localizedImage[i], _depth + 1);
					}
				}
				return message;
			};
			/**
			* Creates a plain object from a TranslatedImage message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.TranslatedImage
			* @static
			* @param {transit_realtime.TranslatedImage} message TranslatedImage
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			TranslatedImage.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.arrays || options.defaults) object.localizedImage = [];
				if (message.localizedImage && message.localizedImage.length) {
					object.localizedImage = Array(message.localizedImage.length);
					for (var j = 0; j < message.localizedImage.length; ++j) object.localizedImage[j] = $root.transit_realtime.TranslatedImage.LocalizedImage.toObject(message.localizedImage[j], options);
				}
				return object;
			};
			/**
			* Converts this TranslatedImage to JSON.
			* @function toJSON
			* @memberof transit_realtime.TranslatedImage
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			TranslatedImage.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for TranslatedImage
			* @function getTypeUrl
			* @memberof transit_realtime.TranslatedImage
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			TranslatedImage.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.TranslatedImage";
			};
			TranslatedImage.LocalizedImage = (function() {
				/**
				* Properties of a LocalizedImage.
				* @memberof transit_realtime.TranslatedImage
				* @interface ILocalizedImage
				* @property {string} url LocalizedImage url
				* @property {string} mediaType LocalizedImage mediaType
				* @property {string|null} [language] LocalizedImage language
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				/**
				* Constructs a new LocalizedImage.
				* @memberof transit_realtime.TranslatedImage
				* @classdesc Represents a LocalizedImage.
				* @implements ILocalizedImage
				* @constructor
				* @param {transit_realtime.TranslatedImage.ILocalizedImage=} [properties] Properties to set
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				function LocalizedImage(properties) {
					if (properties) {
						for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
					}
				}
				/**
				* LocalizedImage url.
				* @member {string} url
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @instance
				*/
				LocalizedImage.prototype.url = "";
				/**
				* LocalizedImage mediaType.
				* @member {string} mediaType
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @instance
				*/
				LocalizedImage.prototype.mediaType = "";
				/**
				* LocalizedImage language.
				* @member {string} language
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @instance
				*/
				LocalizedImage.prototype.language = "";
				/**
				* Creates a new LocalizedImage instance using the specified properties.
				* @function create
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @static
				* @param {transit_realtime.TranslatedImage.ILocalizedImage=} [properties] Properties to set
				* @returns {transit_realtime.TranslatedImage.LocalizedImage} LocalizedImage instance
				*/
				LocalizedImage.create = function create(properties) {
					return new LocalizedImage(properties);
				};
				/**
				* Encodes the specified LocalizedImage message. Does not implicitly {@link transit_realtime.TranslatedImage.LocalizedImage.verify|verify} messages.
				* @function encode
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @static
				* @param {transit_realtime.TranslatedImage.ILocalizedImage} message LocalizedImage message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				LocalizedImage.encode = function encode(message, writer) {
					if (!writer) writer = $Writer.create();
					writer.uint32(10).string(message.url);
					writer.uint32(18).string(message.mediaType);
					if (message.language != null && Object.hasOwnProperty.call(message, "language")) writer.uint32(26).string(message.language);
					if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
					return writer;
				};
				/**
				* Encodes the specified LocalizedImage message, length delimited. Does not implicitly {@link transit_realtime.TranslatedImage.LocalizedImage.verify|verify} messages.
				* @function encodeDelimited
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @static
				* @param {transit_realtime.TranslatedImage.ILocalizedImage} message LocalizedImage message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				LocalizedImage.encodeDelimited = function encodeDelimited(message, writer) {
					return this.encode(message, writer).ldelim();
				};
				/**
				* Decodes a LocalizedImage message from the specified reader or buffer.
				* @function decode
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @param {number} [length] Message length if known beforehand
				* @returns {transit_realtime.TranslatedImage.LocalizedImage} LocalizedImage
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				LocalizedImage.decode = function decode(reader, length, _end, _depth, _target) {
					if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
					if (_depth === void 0) _depth = 0;
					if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
					var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TranslatedImage.LocalizedImage();
					while (reader.pos < end) {
						var start = reader.pos;
						var tag = reader.tag();
						if (tag === _end) {
							_end = void 0;
							break;
						}
						var wireType = tag & 7;
						switch (tag >>>= 3) {
							case 1:
								if (wireType !== 2) break;
								message.url = reader.string();
								continue;
							case 2:
								if (wireType !== 2) break;
								message.mediaType = reader.string();
								continue;
							case 3:
								if (wireType !== 2) break;
								message.language = reader.string();
								continue;
						}
						reader.skipType(wireType, _depth, tag);
						$util.makeProp(message, "$unknowns", false);
						(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
					}
					if (_end !== void 0) throw Error("missing end group");
					if (!message.hasOwnProperty("url")) throw $util.ProtocolError("missing required 'url'", { instance: message });
					if (!message.hasOwnProperty("mediaType")) throw $util.ProtocolError("missing required 'mediaType'", { instance: message });
					return message;
				};
				/**
				* Decodes a LocalizedImage message from the specified reader or buffer, length delimited.
				* @function decodeDelimited
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @returns {transit_realtime.TranslatedImage.LocalizedImage} LocalizedImage
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				LocalizedImage.decodeDelimited = function decodeDelimited(reader) {
					if (!(reader instanceof $Reader)) reader = new $Reader(reader);
					return this.decode(reader, reader.uint32());
				};
				/**
				* Verifies a LocalizedImage message.
				* @function verify
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @static
				* @param {Object.<string,*>} message Plain object to verify
				* @returns {string|null} `null` if valid, otherwise the reason why it is not
				*/
				LocalizedImage.verify = function verify(message, _depth) {
					if (typeof message !== "object" || message === null) return "object expected";
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) return "max depth exceeded";
					if (!$util.isString(message.url)) return "url: string expected";
					if (!$util.isString(message.mediaType)) return "mediaType: string expected";
					if (message.language != null && message.hasOwnProperty("language")) {
						if (!$util.isString(message.language)) return "language: string expected";
					}
					return null;
				};
				/**
				* Creates a LocalizedImage message from a plain object. Also converts values to their respective internal types.
				* @function fromObject
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @static
				* @param {Object.<string,*>} object Plain object
				* @returns {transit_realtime.TranslatedImage.LocalizedImage} LocalizedImage
				*/
				LocalizedImage.fromObject = function fromObject(object, _depth) {
					if (object instanceof $root.transit_realtime.TranslatedImage.LocalizedImage) return object;
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
					var message = new $root.transit_realtime.TranslatedImage.LocalizedImage();
					if (object.url != null) message.url = String(object.url);
					if (object.mediaType != null) message.mediaType = String(object.mediaType);
					if (object.language != null) message.language = String(object.language);
					return message;
				};
				/**
				* Creates a plain object from a LocalizedImage message. Also converts values to other types if specified.
				* @function toObject
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @static
				* @param {transit_realtime.TranslatedImage.LocalizedImage} message LocalizedImage
				* @param {$protobuf.IConversionOptions} [options] Conversion options
				* @returns {Object.<string,*>} Plain object
				*/
				LocalizedImage.toObject = function toObject(message, options) {
					if (!options) options = {};
					var object = {};
					if (options.defaults) {
						object.url = "";
						object.mediaType = "";
						object.language = "";
					}
					if (message.url != null && message.hasOwnProperty("url")) object.url = message.url;
					if (message.mediaType != null && message.hasOwnProperty("mediaType")) object.mediaType = message.mediaType;
					if (message.language != null && message.hasOwnProperty("language")) object.language = message.language;
					return object;
				};
				/**
				* Converts this LocalizedImage to JSON.
				* @function toJSON
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @instance
				* @returns {Object.<string,*>} JSON object
				*/
				LocalizedImage.prototype.toJSON = function toJSON() {
					return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
				};
				/**
				* Gets the type url for LocalizedImage
				* @function getTypeUrl
				* @memberof transit_realtime.TranslatedImage.LocalizedImage
				* @static
				* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
				* @returns {string} The type url
				*/
				LocalizedImage.getTypeUrl = function getTypeUrl(prefix) {
					if (prefix === void 0) prefix = "type.googleapis.com";
					return prefix + "/transit_realtime.TranslatedImage.LocalizedImage";
				};
				return LocalizedImage;
			})();
			return TranslatedImage;
		})();
		transit_realtime.Shape = (function() {
			/**
			* Properties of a Shape.
			* @memberof transit_realtime
			* @interface IShape
			* @property {string|null} [shapeId] Shape shapeId
			* @property {string|null} [encodedPolyline] Shape encodedPolyline
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new Shape.
			* @memberof transit_realtime
			* @classdesc Represents a Shape.
			* @implements IShape
			* @constructor
			* @param {transit_realtime.IShape=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function Shape(properties) {
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* Shape shapeId.
			* @member {string} shapeId
			* @memberof transit_realtime.Shape
			* @instance
			*/
			Shape.prototype.shapeId = "";
			/**
			* Shape encodedPolyline.
			* @member {string} encodedPolyline
			* @memberof transit_realtime.Shape
			* @instance
			*/
			Shape.prototype.encodedPolyline = "";
			/**
			* Creates a new Shape instance using the specified properties.
			* @function create
			* @memberof transit_realtime.Shape
			* @static
			* @param {transit_realtime.IShape=} [properties] Properties to set
			* @returns {transit_realtime.Shape} Shape instance
			*/
			Shape.create = function create(properties) {
				return new Shape(properties);
			};
			/**
			* Encodes the specified Shape message. Does not implicitly {@link transit_realtime.Shape.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.Shape
			* @static
			* @param {transit_realtime.IShape} message Shape message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			Shape.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.shapeId != null && Object.hasOwnProperty.call(message, "shapeId")) writer.uint32(10).string(message.shapeId);
				if (message.encodedPolyline != null && Object.hasOwnProperty.call(message, "encodedPolyline")) writer.uint32(18).string(message.encodedPolyline);
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified Shape message, length delimited. Does not implicitly {@link transit_realtime.Shape.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.Shape
			* @static
			* @param {transit_realtime.IShape} message Shape message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			Shape.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a Shape message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.Shape
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.Shape} Shape
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			Shape.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.Shape();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							message.shapeId = reader.string();
							continue;
						case 2:
							if (wireType !== 2) break;
							message.encodedPolyline = reader.string();
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes a Shape message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.Shape
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.Shape} Shape
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			Shape.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a Shape message.
			* @function verify
			* @memberof transit_realtime.Shape
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			Shape.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.shapeId != null && message.hasOwnProperty("shapeId")) {
					if (!$util.isString(message.shapeId)) return "shapeId: string expected";
				}
				if (message.encodedPolyline != null && message.hasOwnProperty("encodedPolyline")) {
					if (!$util.isString(message.encodedPolyline)) return "encodedPolyline: string expected";
				}
				return null;
			};
			/**
			* Creates a Shape message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.Shape
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.Shape} Shape
			*/
			Shape.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.Shape) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.Shape();
				if (object.shapeId != null) message.shapeId = String(object.shapeId);
				if (object.encodedPolyline != null) message.encodedPolyline = String(object.encodedPolyline);
				return message;
			};
			/**
			* Creates a plain object from a Shape message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.Shape
			* @static
			* @param {transit_realtime.Shape} message Shape
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			Shape.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.defaults) {
					object.shapeId = "";
					object.encodedPolyline = "";
				}
				if (message.shapeId != null && message.hasOwnProperty("shapeId")) object.shapeId = message.shapeId;
				if (message.encodedPolyline != null && message.hasOwnProperty("encodedPolyline")) object.encodedPolyline = message.encodedPolyline;
				return object;
			};
			/**
			* Converts this Shape to JSON.
			* @function toJSON
			* @memberof transit_realtime.Shape
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			Shape.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for Shape
			* @function getTypeUrl
			* @memberof transit_realtime.Shape
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			Shape.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.Shape";
			};
			return Shape;
		})();
		transit_realtime.Stop = (function() {
			/**
			* Properties of a Stop.
			* @memberof transit_realtime
			* @interface IStop
			* @property {string|null} [stopId] Stop stopId
			* @property {transit_realtime.ITranslatedString|null} [stopCode] Stop stopCode
			* @property {transit_realtime.ITranslatedString|null} [stopName] Stop stopName
			* @property {transit_realtime.ITranslatedString|null} [ttsStopName] Stop ttsStopName
			* @property {transit_realtime.ITranslatedString|null} [stopDesc] Stop stopDesc
			* @property {number|null} [stopLat] Stop stopLat
			* @property {number|null} [stopLon] Stop stopLon
			* @property {string|null} [zoneId] Stop zoneId
			* @property {transit_realtime.ITranslatedString|null} [stopUrl] Stop stopUrl
			* @property {string|null} [parentStation] Stop parentStation
			* @property {string|null} [stopTimezone] Stop stopTimezone
			* @property {transit_realtime.Stop.WheelchairBoarding|null} [wheelchairBoarding] Stop wheelchairBoarding
			* @property {string|null} [levelId] Stop levelId
			* @property {transit_realtime.ITranslatedString|null} [platformCode] Stop platformCode
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new Stop.
			* @memberof transit_realtime
			* @classdesc Represents a Stop.
			* @implements IStop
			* @constructor
			* @param {transit_realtime.IStop=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function Stop(properties) {
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* Stop stopId.
			* @member {string} stopId
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.stopId = "";
			/**
			* Stop stopCode.
			* @member {transit_realtime.ITranslatedString|null|undefined} stopCode
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.stopCode = null;
			/**
			* Stop stopName.
			* @member {transit_realtime.ITranslatedString|null|undefined} stopName
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.stopName = null;
			/**
			* Stop ttsStopName.
			* @member {transit_realtime.ITranslatedString|null|undefined} ttsStopName
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.ttsStopName = null;
			/**
			* Stop stopDesc.
			* @member {transit_realtime.ITranslatedString|null|undefined} stopDesc
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.stopDesc = null;
			/**
			* Stop stopLat.
			* @member {number} stopLat
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.stopLat = 0;
			/**
			* Stop stopLon.
			* @member {number} stopLon
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.stopLon = 0;
			/**
			* Stop zoneId.
			* @member {string} zoneId
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.zoneId = "";
			/**
			* Stop stopUrl.
			* @member {transit_realtime.ITranslatedString|null|undefined} stopUrl
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.stopUrl = null;
			/**
			* Stop parentStation.
			* @member {string} parentStation
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.parentStation = "";
			/**
			* Stop stopTimezone.
			* @member {string} stopTimezone
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.stopTimezone = "";
			/**
			* Stop wheelchairBoarding.
			* @member {transit_realtime.Stop.WheelchairBoarding} wheelchairBoarding
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.wheelchairBoarding = 0;
			/**
			* Stop levelId.
			* @member {string} levelId
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.levelId = "";
			/**
			* Stop platformCode.
			* @member {transit_realtime.ITranslatedString|null|undefined} platformCode
			* @memberof transit_realtime.Stop
			* @instance
			*/
			Stop.prototype.platformCode = null;
			/**
			* Creates a new Stop instance using the specified properties.
			* @function create
			* @memberof transit_realtime.Stop
			* @static
			* @param {transit_realtime.IStop=} [properties] Properties to set
			* @returns {transit_realtime.Stop} Stop instance
			*/
			Stop.create = function create(properties) {
				return new Stop(properties);
			};
			/**
			* Encodes the specified Stop message. Does not implicitly {@link transit_realtime.Stop.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.Stop
			* @static
			* @param {transit_realtime.IStop} message Stop message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			Stop.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.stopId != null && Object.hasOwnProperty.call(message, "stopId")) writer.uint32(10).string(message.stopId);
				if (message.stopCode != null && Object.hasOwnProperty.call(message, "stopCode")) $root.transit_realtime.TranslatedString.encode(message.stopCode, writer.uint32(18).fork()).ldelim();
				if (message.stopName != null && Object.hasOwnProperty.call(message, "stopName")) $root.transit_realtime.TranslatedString.encode(message.stopName, writer.uint32(26).fork()).ldelim();
				if (message.ttsStopName != null && Object.hasOwnProperty.call(message, "ttsStopName")) $root.transit_realtime.TranslatedString.encode(message.ttsStopName, writer.uint32(34).fork()).ldelim();
				if (message.stopDesc != null && Object.hasOwnProperty.call(message, "stopDesc")) $root.transit_realtime.TranslatedString.encode(message.stopDesc, writer.uint32(42).fork()).ldelim();
				if (message.stopLat != null && Object.hasOwnProperty.call(message, "stopLat")) writer.uint32(53).float(message.stopLat);
				if (message.stopLon != null && Object.hasOwnProperty.call(message, "stopLon")) writer.uint32(61).float(message.stopLon);
				if (message.zoneId != null && Object.hasOwnProperty.call(message, "zoneId")) writer.uint32(66).string(message.zoneId);
				if (message.stopUrl != null && Object.hasOwnProperty.call(message, "stopUrl")) $root.transit_realtime.TranslatedString.encode(message.stopUrl, writer.uint32(74).fork()).ldelim();
				if (message.parentStation != null && Object.hasOwnProperty.call(message, "parentStation")) writer.uint32(90).string(message.parentStation);
				if (message.stopTimezone != null && Object.hasOwnProperty.call(message, "stopTimezone")) writer.uint32(98).string(message.stopTimezone);
				if (message.wheelchairBoarding != null && Object.hasOwnProperty.call(message, "wheelchairBoarding")) writer.uint32(104).int32(message.wheelchairBoarding);
				if (message.levelId != null && Object.hasOwnProperty.call(message, "levelId")) writer.uint32(114).string(message.levelId);
				if (message.platformCode != null && Object.hasOwnProperty.call(message, "platformCode")) $root.transit_realtime.TranslatedString.encode(message.platformCode, writer.uint32(122).fork()).ldelim();
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified Stop message, length delimited. Does not implicitly {@link transit_realtime.Stop.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.Stop
			* @static
			* @param {transit_realtime.IStop} message Stop message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			Stop.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a Stop message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.Stop
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.Stop} Stop
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			Stop.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.Stop();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							message.stopId = reader.string();
							continue;
						case 2:
							if (wireType !== 2) break;
							message.stopCode = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.stopCode);
							continue;
						case 3:
							if (wireType !== 2) break;
							message.stopName = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.stopName);
							continue;
						case 4:
							if (wireType !== 2) break;
							message.ttsStopName = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.ttsStopName);
							continue;
						case 5:
							if (wireType !== 2) break;
							message.stopDesc = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.stopDesc);
							continue;
						case 6:
							if (wireType !== 5) break;
							message.stopLat = reader.float();
							continue;
						case 7:
							if (wireType !== 5) break;
							message.stopLon = reader.float();
							continue;
						case 8:
							if (wireType !== 2) break;
							message.zoneId = reader.string();
							continue;
						case 9:
							if (wireType !== 2) break;
							message.stopUrl = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.stopUrl);
							continue;
						case 11:
							if (wireType !== 2) break;
							message.parentStation = reader.string();
							continue;
						case 12:
							if (wireType !== 2) break;
							message.stopTimezone = reader.string();
							continue;
						case 13:
							if (wireType !== 0) break;
							message.wheelchairBoarding = reader.int32();
							continue;
						case 14:
							if (wireType !== 2) break;
							message.levelId = reader.string();
							continue;
						case 15:
							if (wireType !== 2) break;
							message.platformCode = $root.transit_realtime.TranslatedString.decode(reader, reader.uint32(), void 0, _depth + 1, message.platformCode);
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes a Stop message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.Stop
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.Stop} Stop
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			Stop.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a Stop message.
			* @function verify
			* @memberof transit_realtime.Stop
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			Stop.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.stopId != null && message.hasOwnProperty("stopId")) {
					if (!$util.isString(message.stopId)) return "stopId: string expected";
				}
				if (message.stopCode != null && message.hasOwnProperty("stopCode")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.stopCode, _depth + 1);
					if (error) return "stopCode." + error;
				}
				if (message.stopName != null && message.hasOwnProperty("stopName")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.stopName, _depth + 1);
					if (error) return "stopName." + error;
				}
				if (message.ttsStopName != null && message.hasOwnProperty("ttsStopName")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.ttsStopName, _depth + 1);
					if (error) return "ttsStopName." + error;
				}
				if (message.stopDesc != null && message.hasOwnProperty("stopDesc")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.stopDesc, _depth + 1);
					if (error) return "stopDesc." + error;
				}
				if (message.stopLat != null && message.hasOwnProperty("stopLat")) {
					if (typeof message.stopLat !== "number") return "stopLat: number expected";
				}
				if (message.stopLon != null && message.hasOwnProperty("stopLon")) {
					if (typeof message.stopLon !== "number") return "stopLon: number expected";
				}
				if (message.zoneId != null && message.hasOwnProperty("zoneId")) {
					if (!$util.isString(message.zoneId)) return "zoneId: string expected";
				}
				if (message.stopUrl != null && message.hasOwnProperty("stopUrl")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.stopUrl, _depth + 1);
					if (error) return "stopUrl." + error;
				}
				if (message.parentStation != null && message.hasOwnProperty("parentStation")) {
					if (!$util.isString(message.parentStation)) return "parentStation: string expected";
				}
				if (message.stopTimezone != null && message.hasOwnProperty("stopTimezone")) {
					if (!$util.isString(message.stopTimezone)) return "stopTimezone: string expected";
				}
				if (message.wheelchairBoarding != null && message.hasOwnProperty("wheelchairBoarding")) switch (message.wheelchairBoarding) {
					default: return "wheelchairBoarding: enum value expected";
					case 0:
					case 1:
					case 2:
				}
				if (message.levelId != null && message.hasOwnProperty("levelId")) {
					if (!$util.isString(message.levelId)) return "levelId: string expected";
				}
				if (message.platformCode != null && message.hasOwnProperty("platformCode")) {
					var error = $root.transit_realtime.TranslatedString.verify(message.platformCode, _depth + 1);
					if (error) return "platformCode." + error;
				}
				return null;
			};
			/**
			* Creates a Stop message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.Stop
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.Stop} Stop
			*/
			Stop.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.Stop) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.Stop();
				if (object.stopId != null) message.stopId = String(object.stopId);
				if (object.stopCode != null) {
					if (typeof object.stopCode !== "object") throw TypeError(".transit_realtime.Stop.stopCode: object expected");
					message.stopCode = $root.transit_realtime.TranslatedString.fromObject(object.stopCode, _depth + 1);
				}
				if (object.stopName != null) {
					if (typeof object.stopName !== "object") throw TypeError(".transit_realtime.Stop.stopName: object expected");
					message.stopName = $root.transit_realtime.TranslatedString.fromObject(object.stopName, _depth + 1);
				}
				if (object.ttsStopName != null) {
					if (typeof object.ttsStopName !== "object") throw TypeError(".transit_realtime.Stop.ttsStopName: object expected");
					message.ttsStopName = $root.transit_realtime.TranslatedString.fromObject(object.ttsStopName, _depth + 1);
				}
				if (object.stopDesc != null) {
					if (typeof object.stopDesc !== "object") throw TypeError(".transit_realtime.Stop.stopDesc: object expected");
					message.stopDesc = $root.transit_realtime.TranslatedString.fromObject(object.stopDesc, _depth + 1);
				}
				if (object.stopLat != null) message.stopLat = Number(object.stopLat);
				if (object.stopLon != null) message.stopLon = Number(object.stopLon);
				if (object.zoneId != null) message.zoneId = String(object.zoneId);
				if (object.stopUrl != null) {
					if (typeof object.stopUrl !== "object") throw TypeError(".transit_realtime.Stop.stopUrl: object expected");
					message.stopUrl = $root.transit_realtime.TranslatedString.fromObject(object.stopUrl, _depth + 1);
				}
				if (object.parentStation != null) message.parentStation = String(object.parentStation);
				if (object.stopTimezone != null) message.stopTimezone = String(object.stopTimezone);
				switch (object.wheelchairBoarding) {
					default:
						if (typeof object.wheelchairBoarding === "number") {
							message.wheelchairBoarding = object.wheelchairBoarding;
							break;
						}
						break;
					case "UNKNOWN":
					case 0:
						message.wheelchairBoarding = 0;
						break;
					case "AVAILABLE":
					case 1:
						message.wheelchairBoarding = 1;
						break;
					case "NOT_AVAILABLE":
					case 2: message.wheelchairBoarding = 2;
				}
				if (object.levelId != null) message.levelId = String(object.levelId);
				if (object.platformCode != null) {
					if (typeof object.platformCode !== "object") throw TypeError(".transit_realtime.Stop.platformCode: object expected");
					message.platformCode = $root.transit_realtime.TranslatedString.fromObject(object.platformCode, _depth + 1);
				}
				return message;
			};
			/**
			* Creates a plain object from a Stop message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.Stop
			* @static
			* @param {transit_realtime.Stop} message Stop
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			Stop.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.defaults) {
					object.stopId = "";
					object.stopCode = null;
					object.stopName = null;
					object.ttsStopName = null;
					object.stopDesc = null;
					object.stopLat = 0;
					object.stopLon = 0;
					object.zoneId = "";
					object.stopUrl = null;
					object.parentStation = "";
					object.stopTimezone = "";
					object.wheelchairBoarding = options.enums === String ? "UNKNOWN" : 0;
					object.levelId = "";
					object.platformCode = null;
				}
				if (message.stopId != null && message.hasOwnProperty("stopId")) object.stopId = message.stopId;
				if (message.stopCode != null && message.hasOwnProperty("stopCode")) object.stopCode = $root.transit_realtime.TranslatedString.toObject(message.stopCode, options);
				if (message.stopName != null && message.hasOwnProperty("stopName")) object.stopName = $root.transit_realtime.TranslatedString.toObject(message.stopName, options);
				if (message.ttsStopName != null && message.hasOwnProperty("ttsStopName")) object.ttsStopName = $root.transit_realtime.TranslatedString.toObject(message.ttsStopName, options);
				if (message.stopDesc != null && message.hasOwnProperty("stopDesc")) object.stopDesc = $root.transit_realtime.TranslatedString.toObject(message.stopDesc, options);
				if (message.stopLat != null && message.hasOwnProperty("stopLat")) object.stopLat = options.json && !isFinite(message.stopLat) ? String(message.stopLat) : message.stopLat;
				if (message.stopLon != null && message.hasOwnProperty("stopLon")) object.stopLon = options.json && !isFinite(message.stopLon) ? String(message.stopLon) : message.stopLon;
				if (message.zoneId != null && message.hasOwnProperty("zoneId")) object.zoneId = message.zoneId;
				if (message.stopUrl != null && message.hasOwnProperty("stopUrl")) object.stopUrl = $root.transit_realtime.TranslatedString.toObject(message.stopUrl, options);
				if (message.parentStation != null && message.hasOwnProperty("parentStation")) object.parentStation = message.parentStation;
				if (message.stopTimezone != null && message.hasOwnProperty("stopTimezone")) object.stopTimezone = message.stopTimezone;
				if (message.wheelchairBoarding != null && message.hasOwnProperty("wheelchairBoarding")) object.wheelchairBoarding = options.enums === String ? $root.transit_realtime.Stop.WheelchairBoarding[message.wheelchairBoarding] === void 0 ? message.wheelchairBoarding : $root.transit_realtime.Stop.WheelchairBoarding[message.wheelchairBoarding] : message.wheelchairBoarding;
				if (message.levelId != null && message.hasOwnProperty("levelId")) object.levelId = message.levelId;
				if (message.platformCode != null && message.hasOwnProperty("platformCode")) object.platformCode = $root.transit_realtime.TranslatedString.toObject(message.platformCode, options);
				return object;
			};
			/**
			* Converts this Stop to JSON.
			* @function toJSON
			* @memberof transit_realtime.Stop
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			Stop.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for Stop
			* @function getTypeUrl
			* @memberof transit_realtime.Stop
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			Stop.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.Stop";
			};
			/**
			* WheelchairBoarding enum.
			* @name transit_realtime.Stop.WheelchairBoarding
			* @enum {number}
			* @property {number} UNKNOWN=0 UNKNOWN value
			* @property {number} AVAILABLE=1 AVAILABLE value
			* @property {number} NOT_AVAILABLE=2 NOT_AVAILABLE value
			*/
			Stop.WheelchairBoarding = (function() {
				var valuesById = {}, values = Object.create(valuesById);
				values[valuesById[0] = "UNKNOWN"] = 0;
				values[valuesById[1] = "AVAILABLE"] = 1;
				values[valuesById[2] = "NOT_AVAILABLE"] = 2;
				return values;
			})();
			return Stop;
		})();
		transit_realtime.TripModifications = (function() {
			/**
			* Properties of a TripModifications.
			* @memberof transit_realtime
			* @interface ITripModifications
			* @property {Array.<transit_realtime.TripModifications.ISelectedTrips>|null} [selectedTrips] TripModifications selectedTrips
			* @property {Array.<string>|null} [startTimes] TripModifications startTimes
			* @property {Array.<string>|null} [serviceDates] TripModifications serviceDates
			* @property {Array.<transit_realtime.TripModifications.IModification>|null} [modifications] TripModifications modifications
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new TripModifications.
			* @memberof transit_realtime
			* @classdesc Represents a TripModifications.
			* @implements ITripModifications
			* @constructor
			* @param {transit_realtime.ITripModifications=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function TripModifications(properties) {
				this.selectedTrips = [];
				this.startTimes = [];
				this.serviceDates = [];
				this.modifications = [];
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* TripModifications selectedTrips.
			* @member {Array.<transit_realtime.TripModifications.ISelectedTrips>} selectedTrips
			* @memberof transit_realtime.TripModifications
			* @instance
			*/
			TripModifications.prototype.selectedTrips = $util.emptyArray;
			/**
			* TripModifications startTimes.
			* @member {Array.<string>} startTimes
			* @memberof transit_realtime.TripModifications
			* @instance
			*/
			TripModifications.prototype.startTimes = $util.emptyArray;
			/**
			* TripModifications serviceDates.
			* @member {Array.<string>} serviceDates
			* @memberof transit_realtime.TripModifications
			* @instance
			*/
			TripModifications.prototype.serviceDates = $util.emptyArray;
			/**
			* TripModifications modifications.
			* @member {Array.<transit_realtime.TripModifications.IModification>} modifications
			* @memberof transit_realtime.TripModifications
			* @instance
			*/
			TripModifications.prototype.modifications = $util.emptyArray;
			/**
			* Creates a new TripModifications instance using the specified properties.
			* @function create
			* @memberof transit_realtime.TripModifications
			* @static
			* @param {transit_realtime.ITripModifications=} [properties] Properties to set
			* @returns {transit_realtime.TripModifications} TripModifications instance
			*/
			TripModifications.create = function create(properties) {
				return new TripModifications(properties);
			};
			/**
			* Encodes the specified TripModifications message. Does not implicitly {@link transit_realtime.TripModifications.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.TripModifications
			* @static
			* @param {transit_realtime.ITripModifications} message TripModifications message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TripModifications.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.selectedTrips != null && message.selectedTrips.length) for (var i = 0; i < message.selectedTrips.length; ++i) $root.transit_realtime.TripModifications.SelectedTrips.encode(message.selectedTrips[i], writer.uint32(10).fork()).ldelim();
				if (message.startTimes != null && message.startTimes.length) for (var i = 0; i < message.startTimes.length; ++i) writer.uint32(18).string(message.startTimes[i]);
				if (message.serviceDates != null && message.serviceDates.length) for (var i = 0; i < message.serviceDates.length; ++i) writer.uint32(26).string(message.serviceDates[i]);
				if (message.modifications != null && message.modifications.length) for (var i = 0; i < message.modifications.length; ++i) $root.transit_realtime.TripModifications.Modification.encode(message.modifications[i], writer.uint32(34).fork()).ldelim();
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified TripModifications message, length delimited. Does not implicitly {@link transit_realtime.TripModifications.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.TripModifications
			* @static
			* @param {transit_realtime.ITripModifications} message TripModifications message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			TripModifications.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a TripModifications message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.TripModifications
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.TripModifications} TripModifications
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TripModifications.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TripModifications();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 2) break;
							if (!(message.selectedTrips && message.selectedTrips.length)) message.selectedTrips = [];
							message.selectedTrips.push($root.transit_realtime.TripModifications.SelectedTrips.decode(reader, reader.uint32(), void 0, _depth + 1));
							continue;
						case 2:
							if (wireType !== 2) break;
							if (!(message.startTimes && message.startTimes.length)) message.startTimes = [];
							message.startTimes.push(reader.string());
							continue;
						case 3:
							if (wireType !== 2) break;
							if (!(message.serviceDates && message.serviceDates.length)) message.serviceDates = [];
							message.serviceDates.push(reader.string());
							continue;
						case 4:
							if (wireType !== 2) break;
							if (!(message.modifications && message.modifications.length)) message.modifications = [];
							message.modifications.push($root.transit_realtime.TripModifications.Modification.decode(reader, reader.uint32(), void 0, _depth + 1));
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes a TripModifications message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.TripModifications
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.TripModifications} TripModifications
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			TripModifications.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a TripModifications message.
			* @function verify
			* @memberof transit_realtime.TripModifications
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			TripModifications.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.selectedTrips != null && message.hasOwnProperty("selectedTrips")) {
					if (!Array.isArray(message.selectedTrips)) return "selectedTrips: array expected";
					for (var i = 0; i < message.selectedTrips.length; ++i) {
						var error = $root.transit_realtime.TripModifications.SelectedTrips.verify(message.selectedTrips[i], _depth + 1);
						if (error) return "selectedTrips." + error;
					}
				}
				if (message.startTimes != null && message.hasOwnProperty("startTimes")) {
					if (!Array.isArray(message.startTimes)) return "startTimes: array expected";
					for (var i = 0; i < message.startTimes.length; ++i) if (!$util.isString(message.startTimes[i])) return "startTimes: string[] expected";
				}
				if (message.serviceDates != null && message.hasOwnProperty("serviceDates")) {
					if (!Array.isArray(message.serviceDates)) return "serviceDates: array expected";
					for (var i = 0; i < message.serviceDates.length; ++i) if (!$util.isString(message.serviceDates[i])) return "serviceDates: string[] expected";
				}
				if (message.modifications != null && message.hasOwnProperty("modifications")) {
					if (!Array.isArray(message.modifications)) return "modifications: array expected";
					for (var i = 0; i < message.modifications.length; ++i) {
						var error = $root.transit_realtime.TripModifications.Modification.verify(message.modifications[i], _depth + 1);
						if (error) return "modifications." + error;
					}
				}
				return null;
			};
			/**
			* Creates a TripModifications message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.TripModifications
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.TripModifications} TripModifications
			*/
			TripModifications.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.TripModifications) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.TripModifications();
				if (object.selectedTrips) {
					if (!Array.isArray(object.selectedTrips)) throw TypeError(".transit_realtime.TripModifications.selectedTrips: array expected");
					message.selectedTrips = Array(object.selectedTrips.length);
					for (var i = 0; i < object.selectedTrips.length; ++i) {
						if (typeof object.selectedTrips[i] !== "object") throw TypeError(".transit_realtime.TripModifications.selectedTrips: object expected");
						message.selectedTrips[i] = $root.transit_realtime.TripModifications.SelectedTrips.fromObject(object.selectedTrips[i], _depth + 1);
					}
				}
				if (object.startTimes) {
					if (!Array.isArray(object.startTimes)) throw TypeError(".transit_realtime.TripModifications.startTimes: array expected");
					message.startTimes = Array(object.startTimes.length);
					for (var i = 0; i < object.startTimes.length; ++i) message.startTimes[i] = String(object.startTimes[i]);
				}
				if (object.serviceDates) {
					if (!Array.isArray(object.serviceDates)) throw TypeError(".transit_realtime.TripModifications.serviceDates: array expected");
					message.serviceDates = Array(object.serviceDates.length);
					for (var i = 0; i < object.serviceDates.length; ++i) message.serviceDates[i] = String(object.serviceDates[i]);
				}
				if (object.modifications) {
					if (!Array.isArray(object.modifications)) throw TypeError(".transit_realtime.TripModifications.modifications: array expected");
					message.modifications = Array(object.modifications.length);
					for (var i = 0; i < object.modifications.length; ++i) {
						if (typeof object.modifications[i] !== "object") throw TypeError(".transit_realtime.TripModifications.modifications: object expected");
						message.modifications[i] = $root.transit_realtime.TripModifications.Modification.fromObject(object.modifications[i], _depth + 1);
					}
				}
				return message;
			};
			/**
			* Creates a plain object from a TripModifications message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.TripModifications
			* @static
			* @param {transit_realtime.TripModifications} message TripModifications
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			TripModifications.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.arrays || options.defaults) {
					object.selectedTrips = [];
					object.startTimes = [];
					object.serviceDates = [];
					object.modifications = [];
				}
				if (message.selectedTrips && message.selectedTrips.length) {
					object.selectedTrips = Array(message.selectedTrips.length);
					for (var j = 0; j < message.selectedTrips.length; ++j) object.selectedTrips[j] = $root.transit_realtime.TripModifications.SelectedTrips.toObject(message.selectedTrips[j], options);
				}
				if (message.startTimes && message.startTimes.length) {
					object.startTimes = Array(message.startTimes.length);
					for (var j = 0; j < message.startTimes.length; ++j) object.startTimes[j] = message.startTimes[j];
				}
				if (message.serviceDates && message.serviceDates.length) {
					object.serviceDates = Array(message.serviceDates.length);
					for (var j = 0; j < message.serviceDates.length; ++j) object.serviceDates[j] = message.serviceDates[j];
				}
				if (message.modifications && message.modifications.length) {
					object.modifications = Array(message.modifications.length);
					for (var j = 0; j < message.modifications.length; ++j) object.modifications[j] = $root.transit_realtime.TripModifications.Modification.toObject(message.modifications[j], options);
				}
				return object;
			};
			/**
			* Converts this TripModifications to JSON.
			* @function toJSON
			* @memberof transit_realtime.TripModifications
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			TripModifications.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for TripModifications
			* @function getTypeUrl
			* @memberof transit_realtime.TripModifications
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			TripModifications.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.TripModifications";
			};
			TripModifications.Modification = (function() {
				/**
				* Properties of a Modification.
				* @memberof transit_realtime.TripModifications
				* @interface IModification
				* @property {transit_realtime.IStopSelector|null} [startStopSelector] Modification startStopSelector
				* @property {transit_realtime.IStopSelector|null} [endStopSelector] Modification endStopSelector
				* @property {number|null} [propagatedModificationDelay] Modification propagatedModificationDelay
				* @property {Array.<transit_realtime.IReplacementStop>|null} [replacementStops] Modification replacementStops
				* @property {string|null} [serviceAlertId] Modification serviceAlertId
				* @property {number|Long|null} [lastModifiedTime] Modification lastModifiedTime
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				/**
				* Constructs a new Modification.
				* @memberof transit_realtime.TripModifications
				* @classdesc Represents a Modification.
				* @implements IModification
				* @constructor
				* @param {transit_realtime.TripModifications.IModification=} [properties] Properties to set
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				function Modification(properties) {
					this.replacementStops = [];
					if (properties) {
						for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
					}
				}
				/**
				* Modification startStopSelector.
				* @member {transit_realtime.IStopSelector|null|undefined} startStopSelector
				* @memberof transit_realtime.TripModifications.Modification
				* @instance
				*/
				Modification.prototype.startStopSelector = null;
				/**
				* Modification endStopSelector.
				* @member {transit_realtime.IStopSelector|null|undefined} endStopSelector
				* @memberof transit_realtime.TripModifications.Modification
				* @instance
				*/
				Modification.prototype.endStopSelector = null;
				/**
				* Modification propagatedModificationDelay.
				* @member {number} propagatedModificationDelay
				* @memberof transit_realtime.TripModifications.Modification
				* @instance
				*/
				Modification.prototype.propagatedModificationDelay = 0;
				/**
				* Modification replacementStops.
				* @member {Array.<transit_realtime.IReplacementStop>} replacementStops
				* @memberof transit_realtime.TripModifications.Modification
				* @instance
				*/
				Modification.prototype.replacementStops = $util.emptyArray;
				/**
				* Modification serviceAlertId.
				* @member {string} serviceAlertId
				* @memberof transit_realtime.TripModifications.Modification
				* @instance
				*/
				Modification.prototype.serviceAlertId = "";
				/**
				* Modification lastModifiedTime.
				* @member {number|Long} lastModifiedTime
				* @memberof transit_realtime.TripModifications.Modification
				* @instance
				*/
				Modification.prototype.lastModifiedTime = $util.Long ? $util.Long.fromBits(0, 0, true) : 0;
				/**
				* Creates a new Modification instance using the specified properties.
				* @function create
				* @memberof transit_realtime.TripModifications.Modification
				* @static
				* @param {transit_realtime.TripModifications.IModification=} [properties] Properties to set
				* @returns {transit_realtime.TripModifications.Modification} Modification instance
				*/
				Modification.create = function create(properties) {
					return new Modification(properties);
				};
				/**
				* Encodes the specified Modification message. Does not implicitly {@link transit_realtime.TripModifications.Modification.verify|verify} messages.
				* @function encode
				* @memberof transit_realtime.TripModifications.Modification
				* @static
				* @param {transit_realtime.TripModifications.IModification} message Modification message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				Modification.encode = function encode(message, writer) {
					if (!writer) writer = $Writer.create();
					if (message.startStopSelector != null && Object.hasOwnProperty.call(message, "startStopSelector")) $root.transit_realtime.StopSelector.encode(message.startStopSelector, writer.uint32(10).fork()).ldelim();
					if (message.endStopSelector != null && Object.hasOwnProperty.call(message, "endStopSelector")) $root.transit_realtime.StopSelector.encode(message.endStopSelector, writer.uint32(18).fork()).ldelim();
					if (message.propagatedModificationDelay != null && Object.hasOwnProperty.call(message, "propagatedModificationDelay")) writer.uint32(24).int32(message.propagatedModificationDelay);
					if (message.replacementStops != null && message.replacementStops.length) for (var i = 0; i < message.replacementStops.length; ++i) $root.transit_realtime.ReplacementStop.encode(message.replacementStops[i], writer.uint32(34).fork()).ldelim();
					if (message.serviceAlertId != null && Object.hasOwnProperty.call(message, "serviceAlertId")) writer.uint32(42).string(message.serviceAlertId);
					if (message.lastModifiedTime != null && Object.hasOwnProperty.call(message, "lastModifiedTime")) writer.uint32(48).uint64(message.lastModifiedTime);
					if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
					return writer;
				};
				/**
				* Encodes the specified Modification message, length delimited. Does not implicitly {@link transit_realtime.TripModifications.Modification.verify|verify} messages.
				* @function encodeDelimited
				* @memberof transit_realtime.TripModifications.Modification
				* @static
				* @param {transit_realtime.TripModifications.IModification} message Modification message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				Modification.encodeDelimited = function encodeDelimited(message, writer) {
					return this.encode(message, writer).ldelim();
				};
				/**
				* Decodes a Modification message from the specified reader or buffer.
				* @function decode
				* @memberof transit_realtime.TripModifications.Modification
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @param {number} [length] Message length if known beforehand
				* @returns {transit_realtime.TripModifications.Modification} Modification
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				Modification.decode = function decode(reader, length, _end, _depth, _target) {
					if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
					if (_depth === void 0) _depth = 0;
					if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
					var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TripModifications.Modification();
					while (reader.pos < end) {
						var start = reader.pos;
						var tag = reader.tag();
						if (tag === _end) {
							_end = void 0;
							break;
						}
						var wireType = tag & 7;
						switch (tag >>>= 3) {
							case 1:
								if (wireType !== 2) break;
								message.startStopSelector = $root.transit_realtime.StopSelector.decode(reader, reader.uint32(), void 0, _depth + 1, message.startStopSelector);
								continue;
							case 2:
								if (wireType !== 2) break;
								message.endStopSelector = $root.transit_realtime.StopSelector.decode(reader, reader.uint32(), void 0, _depth + 1, message.endStopSelector);
								continue;
							case 3:
								if (wireType !== 0) break;
								message.propagatedModificationDelay = reader.int32();
								continue;
							case 4:
								if (wireType !== 2) break;
								if (!(message.replacementStops && message.replacementStops.length)) message.replacementStops = [];
								message.replacementStops.push($root.transit_realtime.ReplacementStop.decode(reader, reader.uint32(), void 0, _depth + 1));
								continue;
							case 5:
								if (wireType !== 2) break;
								message.serviceAlertId = reader.string();
								continue;
							case 6:
								if (wireType !== 0) break;
								message.lastModifiedTime = reader.uint64();
								continue;
						}
						reader.skipType(wireType, _depth, tag);
						$util.makeProp(message, "$unknowns", false);
						(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
					}
					if (_end !== void 0) throw Error("missing end group");
					return message;
				};
				/**
				* Decodes a Modification message from the specified reader or buffer, length delimited.
				* @function decodeDelimited
				* @memberof transit_realtime.TripModifications.Modification
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @returns {transit_realtime.TripModifications.Modification} Modification
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				Modification.decodeDelimited = function decodeDelimited(reader) {
					if (!(reader instanceof $Reader)) reader = new $Reader(reader);
					return this.decode(reader, reader.uint32());
				};
				/**
				* Verifies a Modification message.
				* @function verify
				* @memberof transit_realtime.TripModifications.Modification
				* @static
				* @param {Object.<string,*>} message Plain object to verify
				* @returns {string|null} `null` if valid, otherwise the reason why it is not
				*/
				Modification.verify = function verify(message, _depth) {
					if (typeof message !== "object" || message === null) return "object expected";
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) return "max depth exceeded";
					if (message.startStopSelector != null && message.hasOwnProperty("startStopSelector")) {
						var error = $root.transit_realtime.StopSelector.verify(message.startStopSelector, _depth + 1);
						if (error) return "startStopSelector." + error;
					}
					if (message.endStopSelector != null && message.hasOwnProperty("endStopSelector")) {
						var error = $root.transit_realtime.StopSelector.verify(message.endStopSelector, _depth + 1);
						if (error) return "endStopSelector." + error;
					}
					if (message.propagatedModificationDelay != null && message.hasOwnProperty("propagatedModificationDelay")) {
						if (!$util.isInteger(message.propagatedModificationDelay)) return "propagatedModificationDelay: integer expected";
					}
					if (message.replacementStops != null && message.hasOwnProperty("replacementStops")) {
						if (!Array.isArray(message.replacementStops)) return "replacementStops: array expected";
						for (var i = 0; i < message.replacementStops.length; ++i) {
							var error = $root.transit_realtime.ReplacementStop.verify(message.replacementStops[i], _depth + 1);
							if (error) return "replacementStops." + error;
						}
					}
					if (message.serviceAlertId != null && message.hasOwnProperty("serviceAlertId")) {
						if (!$util.isString(message.serviceAlertId)) return "serviceAlertId: string expected";
					}
					if (message.lastModifiedTime != null && message.hasOwnProperty("lastModifiedTime")) {
						if (!$util.isInteger(message.lastModifiedTime) && !(message.lastModifiedTime && $util.isInteger(message.lastModifiedTime.low) && $util.isInteger(message.lastModifiedTime.high))) return "lastModifiedTime: integer|Long expected";
					}
					return null;
				};
				/**
				* Creates a Modification message from a plain object. Also converts values to their respective internal types.
				* @function fromObject
				* @memberof transit_realtime.TripModifications.Modification
				* @static
				* @param {Object.<string,*>} object Plain object
				* @returns {transit_realtime.TripModifications.Modification} Modification
				*/
				Modification.fromObject = function fromObject(object, _depth) {
					if (object instanceof $root.transit_realtime.TripModifications.Modification) return object;
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
					var message = new $root.transit_realtime.TripModifications.Modification();
					if (object.startStopSelector != null) {
						if (typeof object.startStopSelector !== "object") throw TypeError(".transit_realtime.TripModifications.Modification.startStopSelector: object expected");
						message.startStopSelector = $root.transit_realtime.StopSelector.fromObject(object.startStopSelector, _depth + 1);
					}
					if (object.endStopSelector != null) {
						if (typeof object.endStopSelector !== "object") throw TypeError(".transit_realtime.TripModifications.Modification.endStopSelector: object expected");
						message.endStopSelector = $root.transit_realtime.StopSelector.fromObject(object.endStopSelector, _depth + 1);
					}
					if (object.propagatedModificationDelay != null) message.propagatedModificationDelay = object.propagatedModificationDelay | 0;
					if (object.replacementStops) {
						if (!Array.isArray(object.replacementStops)) throw TypeError(".transit_realtime.TripModifications.Modification.replacementStops: array expected");
						message.replacementStops = Array(object.replacementStops.length);
						for (var i = 0; i < object.replacementStops.length; ++i) {
							if (typeof object.replacementStops[i] !== "object") throw TypeError(".transit_realtime.TripModifications.Modification.replacementStops: object expected");
							message.replacementStops[i] = $root.transit_realtime.ReplacementStop.fromObject(object.replacementStops[i], _depth + 1);
						}
					}
					if (object.serviceAlertId != null) message.serviceAlertId = String(object.serviceAlertId);
					if (object.lastModifiedTime != null) {
						if ($util.Long) (message.lastModifiedTime = $util.Long.fromValue(object.lastModifiedTime)).unsigned = true;
						else if (typeof object.lastModifiedTime === "string") message.lastModifiedTime = parseInt(object.lastModifiedTime, 10);
						else if (typeof object.lastModifiedTime === "number") message.lastModifiedTime = object.lastModifiedTime;
						else if (typeof object.lastModifiedTime === "object") message.lastModifiedTime = new $util.LongBits(object.lastModifiedTime.low >>> 0, object.lastModifiedTime.high >>> 0).toNumber(true);
					}
					return message;
				};
				/**
				* Creates a plain object from a Modification message. Also converts values to other types if specified.
				* @function toObject
				* @memberof transit_realtime.TripModifications.Modification
				* @static
				* @param {transit_realtime.TripModifications.Modification} message Modification
				* @param {$protobuf.IConversionOptions} [options] Conversion options
				* @returns {Object.<string,*>} Plain object
				*/
				Modification.toObject = function toObject(message, options) {
					if (!options) options = {};
					var object = {};
					if (options.arrays || options.defaults) object.replacementStops = [];
					if (options.defaults) {
						object.startStopSelector = null;
						object.endStopSelector = null;
						object.propagatedModificationDelay = 0;
						object.serviceAlertId = "";
						if ($util.Long) {
							var long = new $util.Long(0, 0, true);
							object.lastModifiedTime = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
						} else object.lastModifiedTime = options.longs === String ? "0" : 0;
					}
					if (message.startStopSelector != null && message.hasOwnProperty("startStopSelector")) object.startStopSelector = $root.transit_realtime.StopSelector.toObject(message.startStopSelector, options);
					if (message.endStopSelector != null && message.hasOwnProperty("endStopSelector")) object.endStopSelector = $root.transit_realtime.StopSelector.toObject(message.endStopSelector, options);
					if (message.propagatedModificationDelay != null && message.hasOwnProperty("propagatedModificationDelay")) object.propagatedModificationDelay = message.propagatedModificationDelay;
					if (message.replacementStops && message.replacementStops.length) {
						object.replacementStops = Array(message.replacementStops.length);
						for (var j = 0; j < message.replacementStops.length; ++j) object.replacementStops[j] = $root.transit_realtime.ReplacementStop.toObject(message.replacementStops[j], options);
					}
					if (message.serviceAlertId != null && message.hasOwnProperty("serviceAlertId")) object.serviceAlertId = message.serviceAlertId;
					if (message.lastModifiedTime != null && message.hasOwnProperty("lastModifiedTime")) if (typeof message.lastModifiedTime === "number") object.lastModifiedTime = options.longs === String ? String(message.lastModifiedTime) : message.lastModifiedTime;
					else object.lastModifiedTime = options.longs === String ? $util.Long.prototype.toString.call(message.lastModifiedTime) : options.longs === Number ? new $util.LongBits(message.lastModifiedTime.low >>> 0, message.lastModifiedTime.high >>> 0).toNumber(true) : message.lastModifiedTime;
					return object;
				};
				/**
				* Converts this Modification to JSON.
				* @function toJSON
				* @memberof transit_realtime.TripModifications.Modification
				* @instance
				* @returns {Object.<string,*>} JSON object
				*/
				Modification.prototype.toJSON = function toJSON() {
					return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
				};
				/**
				* Gets the type url for Modification
				* @function getTypeUrl
				* @memberof transit_realtime.TripModifications.Modification
				* @static
				* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
				* @returns {string} The type url
				*/
				Modification.getTypeUrl = function getTypeUrl(prefix) {
					if (prefix === void 0) prefix = "type.googleapis.com";
					return prefix + "/transit_realtime.TripModifications.Modification";
				};
				return Modification;
			})();
			TripModifications.SelectedTrips = (function() {
				/**
				* Properties of a SelectedTrips.
				* @memberof transit_realtime.TripModifications
				* @interface ISelectedTrips
				* @property {Array.<string>|null} [tripIds] SelectedTrips tripIds
				* @property {string|null} [shapeId] SelectedTrips shapeId
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				/**
				* Constructs a new SelectedTrips.
				* @memberof transit_realtime.TripModifications
				* @classdesc Represents a SelectedTrips.
				* @implements ISelectedTrips
				* @constructor
				* @param {transit_realtime.TripModifications.ISelectedTrips=} [properties] Properties to set
				* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
				*/
				function SelectedTrips(properties) {
					this.tripIds = [];
					if (properties) {
						for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
					}
				}
				/**
				* SelectedTrips tripIds.
				* @member {Array.<string>} tripIds
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @instance
				*/
				SelectedTrips.prototype.tripIds = $util.emptyArray;
				/**
				* SelectedTrips shapeId.
				* @member {string} shapeId
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @instance
				*/
				SelectedTrips.prototype.shapeId = "";
				/**
				* Creates a new SelectedTrips instance using the specified properties.
				* @function create
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @static
				* @param {transit_realtime.TripModifications.ISelectedTrips=} [properties] Properties to set
				* @returns {transit_realtime.TripModifications.SelectedTrips} SelectedTrips instance
				*/
				SelectedTrips.create = function create(properties) {
					return new SelectedTrips(properties);
				};
				/**
				* Encodes the specified SelectedTrips message. Does not implicitly {@link transit_realtime.TripModifications.SelectedTrips.verify|verify} messages.
				* @function encode
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @static
				* @param {transit_realtime.TripModifications.ISelectedTrips} message SelectedTrips message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				SelectedTrips.encode = function encode(message, writer) {
					if (!writer) writer = $Writer.create();
					if (message.tripIds != null && message.tripIds.length) for (var i = 0; i < message.tripIds.length; ++i) writer.uint32(10).string(message.tripIds[i]);
					if (message.shapeId != null && Object.hasOwnProperty.call(message, "shapeId")) writer.uint32(18).string(message.shapeId);
					if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
					return writer;
				};
				/**
				* Encodes the specified SelectedTrips message, length delimited. Does not implicitly {@link transit_realtime.TripModifications.SelectedTrips.verify|verify} messages.
				* @function encodeDelimited
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @static
				* @param {transit_realtime.TripModifications.ISelectedTrips} message SelectedTrips message or plain object to encode
				* @param {$protobuf.Writer} [writer] Writer to encode to
				* @returns {$protobuf.Writer} Writer
				*/
				SelectedTrips.encodeDelimited = function encodeDelimited(message, writer) {
					return this.encode(message, writer).ldelim();
				};
				/**
				* Decodes a SelectedTrips message from the specified reader or buffer.
				* @function decode
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @param {number} [length] Message length if known beforehand
				* @returns {transit_realtime.TripModifications.SelectedTrips} SelectedTrips
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				SelectedTrips.decode = function decode(reader, length, _end, _depth, _target) {
					if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
					if (_depth === void 0) _depth = 0;
					if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
					var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.TripModifications.SelectedTrips();
					while (reader.pos < end) {
						var start = reader.pos;
						var tag = reader.tag();
						if (tag === _end) {
							_end = void 0;
							break;
						}
						var wireType = tag & 7;
						switch (tag >>>= 3) {
							case 1:
								if (wireType !== 2) break;
								if (!(message.tripIds && message.tripIds.length)) message.tripIds = [];
								message.tripIds.push(reader.string());
								continue;
							case 2:
								if (wireType !== 2) break;
								message.shapeId = reader.string();
								continue;
						}
						reader.skipType(wireType, _depth, tag);
						$util.makeProp(message, "$unknowns", false);
						(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
					}
					if (_end !== void 0) throw Error("missing end group");
					return message;
				};
				/**
				* Decodes a SelectedTrips message from the specified reader or buffer, length delimited.
				* @function decodeDelimited
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @static
				* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
				* @returns {transit_realtime.TripModifications.SelectedTrips} SelectedTrips
				* @throws {Error} If the payload is not a reader or valid buffer
				* @throws {$protobuf.util.ProtocolError} If required fields are missing
				*/
				SelectedTrips.decodeDelimited = function decodeDelimited(reader) {
					if (!(reader instanceof $Reader)) reader = new $Reader(reader);
					return this.decode(reader, reader.uint32());
				};
				/**
				* Verifies a SelectedTrips message.
				* @function verify
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @static
				* @param {Object.<string,*>} message Plain object to verify
				* @returns {string|null} `null` if valid, otherwise the reason why it is not
				*/
				SelectedTrips.verify = function verify(message, _depth) {
					if (typeof message !== "object" || message === null) return "object expected";
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) return "max depth exceeded";
					if (message.tripIds != null && message.hasOwnProperty("tripIds")) {
						if (!Array.isArray(message.tripIds)) return "tripIds: array expected";
						for (var i = 0; i < message.tripIds.length; ++i) if (!$util.isString(message.tripIds[i])) return "tripIds: string[] expected";
					}
					if (message.shapeId != null && message.hasOwnProperty("shapeId")) {
						if (!$util.isString(message.shapeId)) return "shapeId: string expected";
					}
					return null;
				};
				/**
				* Creates a SelectedTrips message from a plain object. Also converts values to their respective internal types.
				* @function fromObject
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @static
				* @param {Object.<string,*>} object Plain object
				* @returns {transit_realtime.TripModifications.SelectedTrips} SelectedTrips
				*/
				SelectedTrips.fromObject = function fromObject(object, _depth) {
					if (object instanceof $root.transit_realtime.TripModifications.SelectedTrips) return object;
					if (_depth === void 0) _depth = 0;
					if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
					var message = new $root.transit_realtime.TripModifications.SelectedTrips();
					if (object.tripIds) {
						if (!Array.isArray(object.tripIds)) throw TypeError(".transit_realtime.TripModifications.SelectedTrips.tripIds: array expected");
						message.tripIds = Array(object.tripIds.length);
						for (var i = 0; i < object.tripIds.length; ++i) message.tripIds[i] = String(object.tripIds[i]);
					}
					if (object.shapeId != null) message.shapeId = String(object.shapeId);
					return message;
				};
				/**
				* Creates a plain object from a SelectedTrips message. Also converts values to other types if specified.
				* @function toObject
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @static
				* @param {transit_realtime.TripModifications.SelectedTrips} message SelectedTrips
				* @param {$protobuf.IConversionOptions} [options] Conversion options
				* @returns {Object.<string,*>} Plain object
				*/
				SelectedTrips.toObject = function toObject(message, options) {
					if (!options) options = {};
					var object = {};
					if (options.arrays || options.defaults) object.tripIds = [];
					if (options.defaults) object.shapeId = "";
					if (message.tripIds && message.tripIds.length) {
						object.tripIds = Array(message.tripIds.length);
						for (var j = 0; j < message.tripIds.length; ++j) object.tripIds[j] = message.tripIds[j];
					}
					if (message.shapeId != null && message.hasOwnProperty("shapeId")) object.shapeId = message.shapeId;
					return object;
				};
				/**
				* Converts this SelectedTrips to JSON.
				* @function toJSON
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @instance
				* @returns {Object.<string,*>} JSON object
				*/
				SelectedTrips.prototype.toJSON = function toJSON() {
					return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
				};
				/**
				* Gets the type url for SelectedTrips
				* @function getTypeUrl
				* @memberof transit_realtime.TripModifications.SelectedTrips
				* @static
				* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
				* @returns {string} The type url
				*/
				SelectedTrips.getTypeUrl = function getTypeUrl(prefix) {
					if (prefix === void 0) prefix = "type.googleapis.com";
					return prefix + "/transit_realtime.TripModifications.SelectedTrips";
				};
				return SelectedTrips;
			})();
			return TripModifications;
		})();
		transit_realtime.StopSelector = (function() {
			/**
			* Properties of a StopSelector.
			* @memberof transit_realtime
			* @interface IStopSelector
			* @property {number|null} [stopSequence] StopSelector stopSequence
			* @property {string|null} [stopId] StopSelector stopId
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new StopSelector.
			* @memberof transit_realtime
			* @classdesc Represents a StopSelector.
			* @implements IStopSelector
			* @constructor
			* @param {transit_realtime.IStopSelector=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function StopSelector(properties) {
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* StopSelector stopSequence.
			* @member {number} stopSequence
			* @memberof transit_realtime.StopSelector
			* @instance
			*/
			StopSelector.prototype.stopSequence = 0;
			/**
			* StopSelector stopId.
			* @member {string} stopId
			* @memberof transit_realtime.StopSelector
			* @instance
			*/
			StopSelector.prototype.stopId = "";
			/**
			* Creates a new StopSelector instance using the specified properties.
			* @function create
			* @memberof transit_realtime.StopSelector
			* @static
			* @param {transit_realtime.IStopSelector=} [properties] Properties to set
			* @returns {transit_realtime.StopSelector} StopSelector instance
			*/
			StopSelector.create = function create(properties) {
				return new StopSelector(properties);
			};
			/**
			* Encodes the specified StopSelector message. Does not implicitly {@link transit_realtime.StopSelector.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.StopSelector
			* @static
			* @param {transit_realtime.IStopSelector} message StopSelector message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			StopSelector.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.stopSequence != null && Object.hasOwnProperty.call(message, "stopSequence")) writer.uint32(8).uint32(message.stopSequence);
				if (message.stopId != null && Object.hasOwnProperty.call(message, "stopId")) writer.uint32(18).string(message.stopId);
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified StopSelector message, length delimited. Does not implicitly {@link transit_realtime.StopSelector.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.StopSelector
			* @static
			* @param {transit_realtime.IStopSelector} message StopSelector message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			StopSelector.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a StopSelector message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.StopSelector
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.StopSelector} StopSelector
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			StopSelector.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.StopSelector();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 0) break;
							message.stopSequence = reader.uint32();
							continue;
						case 2:
							if (wireType !== 2) break;
							message.stopId = reader.string();
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes a StopSelector message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.StopSelector
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.StopSelector} StopSelector
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			StopSelector.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a StopSelector message.
			* @function verify
			* @memberof transit_realtime.StopSelector
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			StopSelector.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.stopSequence != null && message.hasOwnProperty("stopSequence")) {
					if (!$util.isInteger(message.stopSequence)) return "stopSequence: integer expected";
				}
				if (message.stopId != null && message.hasOwnProperty("stopId")) {
					if (!$util.isString(message.stopId)) return "stopId: string expected";
				}
				return null;
			};
			/**
			* Creates a StopSelector message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.StopSelector
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.StopSelector} StopSelector
			*/
			StopSelector.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.StopSelector) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.StopSelector();
				if (object.stopSequence != null) message.stopSequence = object.stopSequence >>> 0;
				if (object.stopId != null) message.stopId = String(object.stopId);
				return message;
			};
			/**
			* Creates a plain object from a StopSelector message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.StopSelector
			* @static
			* @param {transit_realtime.StopSelector} message StopSelector
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			StopSelector.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.defaults) {
					object.stopSequence = 0;
					object.stopId = "";
				}
				if (message.stopSequence != null && message.hasOwnProperty("stopSequence")) object.stopSequence = message.stopSequence;
				if (message.stopId != null && message.hasOwnProperty("stopId")) object.stopId = message.stopId;
				return object;
			};
			/**
			* Converts this StopSelector to JSON.
			* @function toJSON
			* @memberof transit_realtime.StopSelector
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			StopSelector.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for StopSelector
			* @function getTypeUrl
			* @memberof transit_realtime.StopSelector
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			StopSelector.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.StopSelector";
			};
			return StopSelector;
		})();
		transit_realtime.ReplacementStop = (function() {
			/**
			* Properties of a ReplacementStop.
			* @memberof transit_realtime
			* @interface IReplacementStop
			* @property {number|null} [travelTimeToStop] ReplacementStop travelTimeToStop
			* @property {string|null} [stopId] ReplacementStop stopId
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			/**
			* Constructs a new ReplacementStop.
			* @memberof transit_realtime
			* @classdesc Represents a ReplacementStop.
			* @implements IReplacementStop
			* @constructor
			* @param {transit_realtime.IReplacementStop=} [properties] Properties to set
			* @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding
			*/
			function ReplacementStop(properties) {
				if (properties) {
					for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i) if (properties[keys[i]] != null && keys[i] !== "__proto__") this[keys[i]] = properties[keys[i]];
				}
			}
			/**
			* ReplacementStop travelTimeToStop.
			* @member {number} travelTimeToStop
			* @memberof transit_realtime.ReplacementStop
			* @instance
			*/
			ReplacementStop.prototype.travelTimeToStop = 0;
			/**
			* ReplacementStop stopId.
			* @member {string} stopId
			* @memberof transit_realtime.ReplacementStop
			* @instance
			*/
			ReplacementStop.prototype.stopId = "";
			/**
			* Creates a new ReplacementStop instance using the specified properties.
			* @function create
			* @memberof transit_realtime.ReplacementStop
			* @static
			* @param {transit_realtime.IReplacementStop=} [properties] Properties to set
			* @returns {transit_realtime.ReplacementStop} ReplacementStop instance
			*/
			ReplacementStop.create = function create(properties) {
				return new ReplacementStop(properties);
			};
			/**
			* Encodes the specified ReplacementStop message. Does not implicitly {@link transit_realtime.ReplacementStop.verify|verify} messages.
			* @function encode
			* @memberof transit_realtime.ReplacementStop
			* @static
			* @param {transit_realtime.IReplacementStop} message ReplacementStop message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			ReplacementStop.encode = function encode(message, writer) {
				if (!writer) writer = $Writer.create();
				if (message.travelTimeToStop != null && Object.hasOwnProperty.call(message, "travelTimeToStop")) writer.uint32(8).int32(message.travelTimeToStop);
				if (message.stopId != null && Object.hasOwnProperty.call(message, "stopId")) writer.uint32(18).string(message.stopId);
				if (message.$unknowns != null && Object.hasOwnProperty.call(message, "$unknowns")) for (var i = 0; i < message.$unknowns.length; ++i) writer.raw(message.$unknowns[i]);
				return writer;
			};
			/**
			* Encodes the specified ReplacementStop message, length delimited. Does not implicitly {@link transit_realtime.ReplacementStop.verify|verify} messages.
			* @function encodeDelimited
			* @memberof transit_realtime.ReplacementStop
			* @static
			* @param {transit_realtime.IReplacementStop} message ReplacementStop message or plain object to encode
			* @param {$protobuf.Writer} [writer] Writer to encode to
			* @returns {$protobuf.Writer} Writer
			*/
			ReplacementStop.encodeDelimited = function encodeDelimited(message, writer) {
				return this.encode(message, writer).ldelim();
			};
			/**
			* Decodes a ReplacementStop message from the specified reader or buffer.
			* @function decode
			* @memberof transit_realtime.ReplacementStop
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @param {number} [length] Message length if known beforehand
			* @returns {transit_realtime.ReplacementStop} ReplacementStop
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			ReplacementStop.decode = function decode(reader, length, _end, _depth, _target) {
				if (!(reader instanceof $Reader)) reader = $Reader.create(reader);
				if (_depth === void 0) _depth = 0;
				if (_depth > $Reader.recursionLimit) throw Error("max depth exceeded");
				var end = length === void 0 ? reader.len : reader.pos + length, message = _target || new $root.transit_realtime.ReplacementStop();
				while (reader.pos < end) {
					var start = reader.pos;
					var tag = reader.tag();
					if (tag === _end) {
						_end = void 0;
						break;
					}
					var wireType = tag & 7;
					switch (tag >>>= 3) {
						case 1:
							if (wireType !== 0) break;
							message.travelTimeToStop = reader.int32();
							continue;
						case 2:
							if (wireType !== 2) break;
							message.stopId = reader.string();
							continue;
					}
					reader.skipType(wireType, _depth, tag);
					$util.makeProp(message, "$unknowns", false);
					(message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
				}
				if (_end !== void 0) throw Error("missing end group");
				return message;
			};
			/**
			* Decodes a ReplacementStop message from the specified reader or buffer, length delimited.
			* @function decodeDelimited
			* @memberof transit_realtime.ReplacementStop
			* @static
			* @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
			* @returns {transit_realtime.ReplacementStop} ReplacementStop
			* @throws {Error} If the payload is not a reader or valid buffer
			* @throws {$protobuf.util.ProtocolError} If required fields are missing
			*/
			ReplacementStop.decodeDelimited = function decodeDelimited(reader) {
				if (!(reader instanceof $Reader)) reader = new $Reader(reader);
				return this.decode(reader, reader.uint32());
			};
			/**
			* Verifies a ReplacementStop message.
			* @function verify
			* @memberof transit_realtime.ReplacementStop
			* @static
			* @param {Object.<string,*>} message Plain object to verify
			* @returns {string|null} `null` if valid, otherwise the reason why it is not
			*/
			ReplacementStop.verify = function verify(message, _depth) {
				if (typeof message !== "object" || message === null) return "object expected";
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) return "max depth exceeded";
				if (message.travelTimeToStop != null && message.hasOwnProperty("travelTimeToStop")) {
					if (!$util.isInteger(message.travelTimeToStop)) return "travelTimeToStop: integer expected";
				}
				if (message.stopId != null && message.hasOwnProperty("stopId")) {
					if (!$util.isString(message.stopId)) return "stopId: string expected";
				}
				return null;
			};
			/**
			* Creates a ReplacementStop message from a plain object. Also converts values to their respective internal types.
			* @function fromObject
			* @memberof transit_realtime.ReplacementStop
			* @static
			* @param {Object.<string,*>} object Plain object
			* @returns {transit_realtime.ReplacementStop} ReplacementStop
			*/
			ReplacementStop.fromObject = function fromObject(object, _depth) {
				if (object instanceof $root.transit_realtime.ReplacementStop) return object;
				if (_depth === void 0) _depth = 0;
				if (_depth > $util.recursionLimit) throw Error("max depth exceeded");
				var message = new $root.transit_realtime.ReplacementStop();
				if (object.travelTimeToStop != null) message.travelTimeToStop = object.travelTimeToStop | 0;
				if (object.stopId != null) message.stopId = String(object.stopId);
				return message;
			};
			/**
			* Creates a plain object from a ReplacementStop message. Also converts values to other types if specified.
			* @function toObject
			* @memberof transit_realtime.ReplacementStop
			* @static
			* @param {transit_realtime.ReplacementStop} message ReplacementStop
			* @param {$protobuf.IConversionOptions} [options] Conversion options
			* @returns {Object.<string,*>} Plain object
			*/
			ReplacementStop.toObject = function toObject(message, options) {
				if (!options) options = {};
				var object = {};
				if (options.defaults) {
					object.travelTimeToStop = 0;
					object.stopId = "";
				}
				if (message.travelTimeToStop != null && message.hasOwnProperty("travelTimeToStop")) object.travelTimeToStop = message.travelTimeToStop;
				if (message.stopId != null && message.hasOwnProperty("stopId")) object.stopId = message.stopId;
				return object;
			};
			/**
			* Converts this ReplacementStop to JSON.
			* @function toJSON
			* @memberof transit_realtime.ReplacementStop
			* @instance
			* @returns {Object.<string,*>} JSON object
			*/
			ReplacementStop.prototype.toJSON = function toJSON() {
				return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
			};
			/**
			* Gets the type url for ReplacementStop
			* @function getTypeUrl
			* @memberof transit_realtime.ReplacementStop
			* @static
			* @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
			* @returns {string} The type url
			*/
			ReplacementStop.getTypeUrl = function getTypeUrl(prefix) {
				if (prefix === void 0) prefix = "type.googleapis.com";
				return prefix + "/transit_realtime.ReplacementStop";
			};
			return ReplacementStop;
		})();
		return transit_realtime;
	})();
	module.exports = $root;
}));
//#endregion
export { require_gtfs_realtime as t };
