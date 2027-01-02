import{g as y,a as u,r as _,s as h,f as b}from"./box-COlMKAvT.js";import"./run--Te2XWc5.js";import"./said-C_kl-Mit.js";import"./CapsuleControl-DG-GvQOC.js";const w="/syntax-infra/pr-787/app/assets/contourpy-1.3.3-cp314-cp314-pyemscripten_2026_0_wasm32-CVZDbktR.whl",g="/syntax-infra/pr-787/app/assets/cycler-0.12.1-py3-none-any-BvsXJUfa.whl",k="/syntax-infra/pr-787/app/assets/fonttools-4.62.1-py3-none-any-DLHRA2nG.whl",v="/syntax-infra/pr-787/app/assets/kiwisolver-1.5.0-cp314-cp314-pyemscripten_2026_0_wasm32-D8bYHqIS.whl",E="/syntax-infra/pr-787/app/assets/matplotlib-3.10.8-cp314-cp314-pyemscripten_2026_0_wasm32-DZGpZ_QH.whl",x="/syntax-infra/pr-787/app/assets/numpy-2.4.6-cp314-cp314-pyemscripten_2026_0_wasm32-ZOXDbq2S.whl",S="/syntax-infra/pr-787/app/assets/packaging-26.1-py3-none-any-DuXVAB4s.whl",j="/syntax-infra/pr-787/app/assets/pandas-3.0.2-cp314-cp314-pyemscripten_2026_0_wasm32-_9o_7ya6.whl",N="/syntax-infra/pr-787/app/assets/pillow-12.2.0-cp314-cp314-pyemscripten_2026_0_wasm32-BzjsL6xi.whl",T="/syntax-infra/pr-787/app/assets/pyodide.asm-IOSb1E53.mjs",z="/syntax-infra/pr-787/app/assets/pyodide.asm-Dqlbm8Xe.wasm",O="/syntax-infra/pr-787/app/assets/pyodide-DywYdryb.mjs",A="/syntax-infra/pr-787/app/assets/pyparsing-3.3.2-py3-none-any-BGYKMhK-.whl",I="/syntax-infra/pr-787/app/assets/python_dateutil-2.9.0.post0-py2.py3-none-any-LGlp7m0f.whl",L="/syntax-infra/pr-787/app/assets/python_stdlib-Ds4tH5sN.zip",F="/syntax-infra/pr-787/app/assets/pytz-2026.1.post1-py2.py3-none-any-DtOwfVhA.whl",P="/syntax-infra/pr-787/app/assets/six-1.17.0-py2.py3-none-any-C1RvbsAO.whl",M=String.raw`
import ast, base64, builtins, errno, importlib.abc, importlib.machinery, io, json, linecache, math, random, sys, types

MAX_LINES, MAX_TEXT, ENDLESS, MAX_PICTURES = 200, 2000, 2000, 6

class PrintLimit(BaseException): pass
class TimeLimit(BaseException): pass

class Said(io.TextIOBase):
    """What is printed. What is typed is seen too, and kept apart from what the program itself says."""
    def __init__(self, tell):
        self.all, self.own, self.bare, self.room, self.breaks, self.rest, self.sent, self.tell = [], [], [], 0, 0, "", 0, tell
    def writable(self): return True
    def write(self, text):
        self.add(text)
        self.own.append(text)
        self.bare.append(text)
        return len(text)
    def asked(self, text):
        # What input() shows before it waits. A test may be written with it or without it, so it is kept apart too.
        self.add(text)
        self.own.append(text)
    def add(self, text):
        self.room += len(text)
        self.breaks += text.count("\n")
        if self.room > MAX_LINES * MAX_TEXT or self.breaks > ENDLESS: raise PrintLimit()
        self.all.append(text)
        if not self.tell: return
        *lines, self.rest = (self.rest + text).split("\n")
        for line in lines:
            if self.sent < MAX_LINES: self.tell({"line": line[:MAX_TEXT]})
            self.sent += 1

class Files(importlib.abc.MetaPathFinder, importlib.abc.Loader):
    """The other files of a program, and of the libraries only those its lesson has."""
    def __init__(self, files, missing): self.files, self.missing = files, missing
    def find_spec(self, name, path=None, target=None):
        if name in self.files: return importlib.machinery.ModuleSpec(name, self)
        if name in self.missing: raise ModuleNotFoundError(f"No module named '{name}'", name=name)
    def create_module(self, spec): return None
    def exec_module(self, module): exec(compile(self.files[module.__name__], module.__name__ + ".py", "exec"), module.__dict__)

def plain(value):
    """A value as JSON could say it, so that a list of numpy or pandas is compared like any other."""
    kind = type(value).__module__.split(".")[0]
    if kind == "pandas" and hasattr(value, "to_dict") and hasattr(value, "columns"): return {str(name): plain(value[name]) for name in value.columns}
    if kind in ("numpy", "pandas") and hasattr(value, "tolist"): return plain(value.tolist())
    if isinstance(value, (list, tuple)): return [plain(one) for one in value]
    if isinstance(value, dict): return {(key if isinstance(key, str) else json.dumps(plain(key))): plain(one) for key, one in value.items()}
    if isinstance(value, float) and math.isnan(value): return None
    return value

def same(a, b):
    n = (int, float)
    if isinstance(a, bool) != isinstance(b, bool): return False
    if isinstance(a, n) and isinstance(b, n): return a == b or abs(a - b) <= 1e-9 * max(1, abs(a), abs(b))
    if isinstance(a, list) and isinstance(b, list): return len(a) == len(b) and all(map(same, a, b))
    if isinstance(a, dict) and isinstance(b, dict): return a.keys() == b.keys() and all(same(a[key], b[key]) for key in a)
    return a == b

def shown(value):
    scalar = type(value).__module__ == "numpy" and getattr(value, "ndim", 1) == 0
    return repr(value.item() if scalar else value)

def tidy(text): return "\n".join(line.rstrip() for line in text.split("\n")).rstrip("\n")
def lines_of(text): return [line[:MAX_TEXT] for line in text.removesuffix("\n").split("\n")[:MAX_LINES]] if text else []

def given(source, when):
    """The same program with other values in it, on the lines they stood on."""
    lines = source.split("\n")
    for name, value in (when or {}).items():
        for i, line in enumerate(lines):
            if line.startswith(name) and line[len(name):].lstrip().startswith("=") and not line[len(name):].lstrip().startswith("=="):
                lines[i] = f"{name} = {value!r}"
                break
    return "\n".join(lines)

def loop_at(source, line):
    """The loop a line is in: a while before a for, since only that one can go on for ever by itself."""
    try: loops = [one for one in ast.walk(ast.parse(source)) if isinstance(one, (ast.While, ast.For)) and one.lineno <= line <= one.end_lineno]
    except SyntaxError: return line
    whiles = [one for one in loops if isinstance(one, ast.While)]
    return max((one.lineno for one in whiles or loops), default=line)

KEPT_MODULES, KEPT_BUILTINS, KEPT_FINDERS = set(), {}, []
def keep():
    """What Python is before any program has run."""
    KEPT_MODULES.update(sys.modules)
    KEPT_BUILTINS.update(builtins.__dict__)
    KEPT_FINDERS[:] = sys.meta_path
def put_back(seed):
    for name in set(sys.modules) - KEPT_MODULES:
        if name.split(".")[0] in own_files: del sys.modules[name]
    builtins.__dict__.clear()
    builtins.__dict__.update(KEPT_BUILTINS)
    sys.meta_path[:] = KEPT_FINDERS
    random.seed(seed)
    for name, real in CHANCE.items(): setattr(random, name, real)
    if "numpy" in sys.modules: sys.modules["numpy"].random.seed(None if seed is None else seed % 2 ** 32)
    if "matplotlib.pyplot" in sys.modules:
        sys.modules["matplotlib.pyplot"].close("all")
        sys.modules["matplotlib"].rcdefaults()
own_files = set()
CHANCE = {name: getattr(random, name) for name in ("randint", "randrange", "choice", "random", "uniform")}
def fix_chance(values):
    """What chance gives in a test, in order."""
    if not values: return
    left = iter(values * 1000)
    for name in CHANCE: setattr(random, name, lambda *_, **__: next(left))

def lesson_run(asked, tell, watch):
    job = json.loads(asked)
    say = lambda step: tell(json.dumps(step))
    files = {file["name"]: file["code"] for file in job.get("files") or []}
    sources = {"main.py": job["source"], **{name + ".py": code for name, code in files.items()}}
    pictures = []

    def stop(error, source):
        name, message = type(error).__name__, str(error)
        if isinstance(error, KeyboardInterrupt): name, message = "TimeLimit", "The program ran too long."
        if isinstance(error, OSError) and error.errno == errno.ENOSPC: name, message = "MemoryError", ""
        if isinstance(error, PrintLimit): message = "The program printed too much."
        if isinstance(error, RecursionError): name, message = "RuntimeError", "maximum recursion depth exceeded"
        of, line = None, None
        if isinstance(error, SyntaxError):
            of, line, message = error.filename, error.lineno, error.msg or message
            if name == "TabError": name = "IndentationError"
        else:
            at = error.__traceback__
            while at:
                if at.tb_frame.f_code.co_filename in sources: of, line = at.tb_frame.f_code.co_filename, at.tb_lineno
                at = at.tb_next
        text = sources.get(of, "")
        if line and name in ("TimeLimit", "PrintLimit"): line = loop_at(text, line)
        end = len(text.rstrip().split("\n"))
        said = {"name": name, "message": message[:300], "line": min(line, end) if line else None, "atEnd": name == "SyntaxError" and bool(line) and line >= end}
        if of and of != "main.py": said["file"] = of[:-3]
        return said

    class One:
        """One start of the program, with names of its own."""
        def __init__(self, typed, live, chance=None):
            own_files.update(files)
            put_back(job.get("seed"))
            fix_chance(chance)
            sys.meta_path.insert(0, Files(files, set(job.get("without") or [])))
            self.typed, self.left, self.said = typed or [], list(typed or []), Said(say if live else None)
            self.live, self.names = live, {"__name__": "__main__", "__builtins__": builtins}
        def ask(self, words=""):
            self.said.asked(str(words))
            if not self.left: raise EOFError()
            line = str(self.left.pop(0))
            self.said.add(line + "\n")
            return line
        def drawn(self, *_, **__):
            plt = sys.modules.get("matplotlib.pyplot")
            if not plt: return
            for number in plt.get_fignums():
                if self.live and len(pictures) < MAX_PICTURES:
                    into = io.BytesIO()
                    plt.figure(number).savefig(into, format="png", dpi=144, bbox_inches="tight")
                    pictures.append("data:image/png;base64," + base64.b64encode(into.getvalue()).decode())
        def run(self, source, name="main.py", work=None):
            before = sys.stdout, sys.stderr
            sys.stdout, sys.stderr, builtins.input = self.said, io.StringIO(), self.ask
            plt = sys.modules.get("matplotlib.pyplot")
            if plt:
                def show(*_, **__):
                    self.drawn()
                    plt.close("all")
                plt.show = show
            try:
                watch(True)
                if work: work()
                else: exec(compile(source, name, "exec"), self.names)
            except SystemExit: pass
            except BaseException as error:
                watch(False)
                return stop(error, source)
            finally:
                watch(False)
                sys.stdout, sys.stderr = before

    tests = job["tests"]
    first = tests[0] if tests else {}
    began = given(job["source"], first.get("when"))
    main = One(first.get("types"), True, first.get("random"))
    stopped = main.run(began)
    if not stopped: stopped = main.run(began, work=main.drawn)
    heard = "".join(main.said.all)
    out = {"printed": lines_of(heard), "more": heard.count("\n") > MAX_LINES, "stopped": stopped, "tests": [], "pictures": pictures}
    if stopped and (not job.get("each") or stopped["name"] in ("SyntaxError", "IndentationError", "TimeLimit", "PrintLimit")): return json.dumps(out)

    for i, test in enumerate(tests):
        run, gives = test.get("run"), "gives" in test
        result = {"ok": True, "got": None, "type": None, "wanted": None, "printed": None, "stopped": None}
        is_main = i == 0 and not run
        one, source, before = main if is_main else One(test.get("types"), False, test.get("random")), given(job["source"], test.get("when")), None
        error = stopped if is_main else one.run(source)
        # It stopped after making its functions, so they can still be asked.
        if error and job.get("each") and run and not error["name"].endswith("Limit"): before, error = error, None
        if not error and run:
            one.said.own.clear()
            one.said.bare.clear()
            error = one.run("lesson_got = (" + run + "\n)", "the test")
            if error and before and error["name"] == "NameError" and not error["line"]: error = before
            if not error:
                got = one.names["lesson_got"]
                def judge():
                    result["got"] = shown(got)[:400]
                    kind = plain(got)
                    result["type"] = "undefined" if got is None else "string" if isinstance(kind, str) else "number" if isinstance(kind, (int, float)) and not isinstance(kind, bool) else "other"
                    if gives:
                        result["wanted"] = repr(test["gives"])
                        result["ok"] = bool(same(kind, plain(test["gives"])))
                error = one.run("", work=judge)
        if error: result["ok"], result["stopped"] = False, error
        printed = tidy("".join(one.said.own))
        if test.get("prints") is not None:
            result["printed"] = printed[:1000]
            if tidy(test["prints"]) == tidy("".join(one.said.bare)): result["printed"] = tidy("".join(one.said.bare))[:1000]
            if result["printed"] != tidy(test["prints"]): result["ok"] = False
        # A program of the learner's own: it asks as often as someone types, and says something back.
        if not error and not run and not gives and test.get("prints") is None:
            wanted, answered = len(one.typed), len(one.typed) - len(one.left)
            result["printed"], result["asked"] = printed[:1000], answered
            if answered < wanted: result["said"] = f"It asks {answered} question{'' if answered == 1 else 's'}, and it should ask {wanted}." if answered else "It asks nothing yet. A question is asked with ${"`input()`"}."
            elif not printed and not pictures: result["said"] = "It asks, and then says nothing back. Print a reply."
            if result.get("said"): result["ok"] = False
        out["tests"].append(result)
        say({"test": result})
    put_back(None)
    return json.dumps(out)
`,B=String.raw`(function (parts, mostBytes) {
  'use strict'
  var read = parts.read || (0, eval)
  var AT = 'http://python/', MOST_BYTES = mostBytes || 768 * 1024 * 1024, NEVER = function () { return false }
  var take = function (name) { var one = parts[name]; delete parts[name]; return one }
  var text = function (name) { return new TextDecoder().decode(take(name)) }
  var here = function (name) { return text(name).split('import.meta.url').join(JSON.stringify(AT + name)) }
  var engine = take('pyodide.asm.wasm'), lock = JSON.parse(text('pyodide-lock.json'))
  var wanted = Object.keys(lock.packages).filter(function (name) { return parts[lock.packages[name].file_name] })

  self.fetch = function (asked) {
    var bytes = take(String(asked && asked.href || asked).split('/').pop())
    var has = bytes instanceof ArrayBuffer
    return Promise.resolve({ ok: has, status: has ? 200 : 404, arrayBuffer: function () { return Promise.resolve(bytes) }, bytes: function () { return Promise.resolve(new Uint8Array(bytes)) } })
  }
  WebAssembly.instantiateStreaming = function (_, imports) {
    return WebAssembly.instantiate(engine, imports).then(function (instance) { return { instance: instance, module: engine } })
  }
  // What the sealed worker lacks: a place, and a clock to wait by.
  if (!self.location) self.location = { href: AT, toString: function () { return AT } }
  if (!self.setTimeout) self.setTimeout = function (work) { Promise.resolve().then(work); return 1 }
  // A program that keeps more and more is told that there is no room, before the device is out of it. What it writes in
  // files counts too. They are not in Python's own memory, so each write says how much more it takes.
  var filed = 0, FEW_BYTES = 16 * 1024 * 1024, room = function (more) { return more + filed <= MOST_BYTES }
  var grow = WebAssembly.Memory.prototype.grow
  WebAssembly.Memory.prototype.grow = function (pages) {
    if (!room(this.buffer.byteLength + pages * 65536)) throw new RangeError('no room')
    return grow.call(this, pages)
  }

  var make = read('(function () {' + here('pyodide.asm.mjs').replace(/export default (\w+);?\s*$/, 'return $1') + '\n})()')
  var load = read('(function () {' + here('pyodide.mjs').replace(/export\s*\{\s*(\w+) as loadPyodide[^}]*\};?/, 'return $1;') + '\n})()')
  var quiet = function () {}, late = NEVER, watched = false, said = 0
  var countFiles = function (python) {
    var FS = python.FS, MEMFS = FS.filesystems.MEMFS, write = MEMFS.ops_table.file.stream.write, resize = MEMFS.resizeFileStorage
    var sizeOf = function (node) {
      if (FS.isDir(node.mode)) return node.contents ? Object.keys(node.contents).reduce(function (sum, name) { return sum + sizeOf(node.contents[name]) }, 0) : 0
      return ArrayBuffer.isView(node.contents) ? node.contents.length : 0
    }
    var before = sizeOf(FS.root), held = function () { return python._module.HEAP8.buffer.byteLength }
    var take = function (node, size) {
      // A file that grows gets an eighth more than it asked for.
      var more = Math.ceil(size * 1.125) - (node.contents ? node.contents.length : 0)
      if (size <= (node.contents ? node.contents.length : 0)) return
      // Counted anew before it is refused, since files are taken away too.
      if (!room(held() + more)) filed = Math.max(0, sizeOf(FS.root) - before)
      // Python never gives memory back, so a few files have room of their own.
      if (!room(held() + more) && filed + more > FEW_BYTES) throw new FS.ErrnoError(51)
      filed += more
    }
    MEMFS.ops_table.file.stream.write = function (stream, buffer, offset, length, position, canOwn) { take(stream.node, position + length); return write.call(this, stream, buffer, offset, length, position, canOwn) }
    MEMFS.resizeFileStorage = function (node, size) { take(node, size); return resize.call(this, node, size) }
  }
  return load({ createPyodideModule: make, lockFileContents: lock, indexURL: AT, packageBaseUrl: AT, stdout: quiet, stderr: quiet, stdin: function () { return null } }).then(function (python) {
    return python.loadPackage(wanted, { messageCallback: quiet, errorCallback: function (said) { throw new Error(said) } }).then(function () {
      var names = python.globals.get('dict')()
      python.runPython(${JSON.stringify(M)}, { globals: names })
      python.runPython('import warnings\nwarnings.simplefilter("ignore")\nif "matplotlib" in LIBRARIES:\n    import matplotlib\n    matplotlib.use("agg")\n    import matplotlib.pyplot as plt\n    plt.figure().savefig(io.BytesIO())\n    plt.close("all")\nif "pandas" in LIBRARIES: import pandas\nif "numpy" in LIBRARIES: import numpy\nkeep()'.replace(/LIBRARIES/g, JSON.stringify(wanted)), { globals: names })
      // Python looks here as it goes. 2 is what Ctrl and C would say. It is said again to a program that takes no notice,
      // and not so soon that what ends the program would be stopped itself.
      python.setInterruptBuffer({ get 0() { if (!watched || !late() || Date.now() - said < 100) return 0; said = Date.now(); return 2 }, set 0(_) {} })
      countFiles(python)
      var run = names.get('lesson_run')
      return function (job, step, isLate) {
        late = isLate
        try { return JSON.parse(run(JSON.stringify(job), function (one) { step(JSON.parse(one)) }, function (on) { watched = on })) } finally { late = NEVER }
      }
    })
  })
})`,R=["pyodide.asm.wasm","pyodide.asm.mjs","pyodide.mjs","python_stdlib.zip","pyodide-lock.json"];function D({packages:t},a){const n=new Set,e=s=>{n.has(s)||(n.add(s),t[s].depends.forEach(e))};return a.forEach(e),[...R,...[...n].map(s=>t[s].file_name)]}const X={"pyodide.mjs":{from:"https://cdn.jsdelivr.net/npm/pyodide@314.0.8/pyodide.mjs",size:17758,sha256:"1bb8cc14f9405aaa7cd4e00c12edd0a8539de9cc026618d6ee5a9663f367dc70"},"pyodide.asm.mjs":{from:"https://cdn.jsdelivr.net/npm/pyodide@314.0.8/pyodide.asm.mjs",size:1250259,sha256:"22514b8be6980e28a02c8b1d6387ce8dfe666fc4edf8d547cff5dce29ff4d972"},"pyodide.asm.wasm":{from:"https://cdn.jsdelivr.net/npm/pyodide@314.0.8/pyodide.asm.wasm",size:9597892,sha256:"e14d49ceca9b4a0e274ea918f3a898de2d3880b6e5573a6cfe1a2267ecc70329"},"python_stdlib.zip":{from:"https://cdn.jsdelivr.net/npm/pyodide@314.0.8/python_stdlib.zip",size:2545550,sha256:"2bd3394a145bfbbe5bbc9d9d6ab9136abbb986c6fef6c142b3a2962227aa5c28"},"contourpy-1.3.3-cp314-cp314-pyemscripten_2026_0_wasm32.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/contourpy-1.3.3-cp314-cp314-pyemscripten_2026_0_wasm32.whl",size:118874,sha256:"0ac15ebf9f820d2d1c3526388aa2818b631cb6c4aae1682efd6b4cc12c1f302c"},"cycler-0.12.1-py3-none-any.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/cycler-0.12.1-py3-none-any.whl",size:8321,sha256:"8ee450085f15b47f78b034d60059af6a3649e98fa5dde073363437742cc0b4ea"},"fonttools-4.62.1-py3-none-any.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/fonttools-4.62.1-py3-none-any.whl",size:1152647,sha256:"0d1516e073fd0a8d8e6d9af46417b6a26209a42518024a18f7085e72d2599605"},"kiwisolver-1.5.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/kiwisolver-1.5.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl",size:36616,sha256:"47781998156721147c128a3c74547d5703e0e3cc454d8203e629339368308a93"},"matplotlib-3.10.8-cp314-cp314-pyemscripten_2026_0_wasm32.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/matplotlib-3.10.8-cp314-cp314-pyemscripten_2026_0_wasm32.whl",size:6982033,sha256:"722857932f8f62eac64f8439af15c94d427f9fb945f9590cd242805c983d2d54"},"numpy-2.4.6-cp314-cp314-pyemscripten_2026_0_wasm32.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/numpy-2.4.6-cp314-cp314-pyemscripten_2026_0_wasm32.whl",size:2960568,sha256:"a292c1f5d7d8a2208cd5e94fc467604c131cabcd2fc14fed6eefde121e7fabdf"},"packaging-26.1-py3-none-any.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/packaging-26.1-py3-none-any.whl",size:95852,sha256:"565acbbea54da30348b6d68b6a54373e6f777987db9f1db6966b4b3a5060d303"},"pandas-3.0.2-cp314-cp314-pyemscripten_2026_0_wasm32.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pandas-3.0.2-cp314-cp314-pyemscripten_2026_0_wasm32.whl",size:4177749,sha256:"45ff57772cc2f366a8582c7d3097cc4e6676342ecd5a3c08184a43462d5a02ae"},"pillow-12.2.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pillow-12.2.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl",size:1037806,sha256:"e29838b7a756e4ee0f27a9cfa9a387ee0dfa2e9dd44be2dd595130b9f9d93ac3"},"pyparsing-3.3.2-py3-none-any.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyparsing-3.3.2-py3-none-any.whl",size:122781,sha256:"f0dd8225b5f8e945980b400bd465b4b90cb0498a2eede0d9dbea98372f6110c5"},"python_dateutil-2.9.0.post0-py2.py3-none-any.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/python_dateutil-2.9.0.post0-py2.py3-none-any.whl",size:229892,sha256:"9b13365edf9c188f570baf9c540bbb3029ada2a2dacb9694b3659941693ee9e5"},"pytz-2026.1.post1-py2.py3-none-any.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pytz-2026.1.post1-py2.py3-none-any.whl",size:510489,sha256:"b8249d6450146e0b61e6d710dc02ebb35a904796c4c2f97fe87d4ac5872db36a"},"six-1.17.0-py2.py3-none-any.whl":{from:"https://cdn.jsdelivr.net/pyodide/v314.0.8/full/six-1.17.0-py2.py3-none-any.whl",size:11050,sha256:"228c50f73aa7addf2c2ccf2979c256802a59ab69cad8152b31b9443cc8140f42"}},C={abi_version:"2026_0",arch:"wasm32",platform:"emscripten_5_0_3",python:"3.14.2"},U={contourpy:{depends:["numpy"],file_name:"contourpy-1.3.3-cp314-cp314-pyemscripten_2026_0_wasm32.whl",imports:["contourpy"],install_dir:"site",name:"contourpy",package_type:"package",sha256:"0ac15ebf9f820d2d1c3526388aa2818b631cb6c4aae1682efd6b4cc12c1f302c",tool:{},unvendored_tests:!1,version:"1.3.3"},cycler:{depends:["six"],file_name:"cycler-0.12.1-py3-none-any.whl",imports:["cycler"],install_dir:"site",name:"cycler",package_type:"package",sha256:"8ee450085f15b47f78b034d60059af6a3649e98fa5dde073363437742cc0b4ea",tool:{},unvendored_tests:!1,version:"0.12.1"},fonttools:{depends:[],file_name:"fonttools-4.62.1-py3-none-any.whl",imports:["fontTools"],install_dir:"site",name:"fonttools",package_type:"package",sha256:"0d1516e073fd0a8d8e6d9af46417b6a26209a42518024a18f7085e72d2599605",tool:{},unvendored_tests:!1,version:"4.62.1"},kiwisolver:{depends:[],file_name:"kiwisolver-1.5.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl",imports:["kiwisolver"],install_dir:"site",name:"kiwisolver",package_type:"package",sha256:"47781998156721147c128a3c74547d5703e0e3cc454d8203e629339368308a93",tool:{},unvendored_tests:!1,version:"1.5.0"},matplotlib:{depends:["contourpy","cycler","fonttools","kiwisolver","numpy","packaging","pillow","pyparsing","python-dateutil","pytz"],file_name:"matplotlib-3.10.8-cp314-cp314-pyemscripten_2026_0_wasm32.whl",imports:["pylab","mpl_toolkits","matplotlib"],install_dir:"site",name:"matplotlib",package_type:"package",sha256:"722857932f8f62eac64f8439af15c94d427f9fb945f9590cd242805c983d2d54",tool:{},unvendored_tests:!0,version:"3.10.8"},numpy:{depends:[],file_name:"numpy-2.4.6-cp314-cp314-pyemscripten_2026_0_wasm32.whl",imports:["numpy"],install_dir:"site",name:"numpy",package_type:"package",sha256:"a292c1f5d7d8a2208cd5e94fc467604c131cabcd2fc14fed6eefde121e7fabdf",tool:{},unvendored_tests:!1,version:"2.4.6"},packaging:{depends:[],file_name:"packaging-26.1-py3-none-any.whl",imports:["packaging"],install_dir:"site",name:"packaging",package_type:"package",sha256:"565acbbea54da30348b6d68b6a54373e6f777987db9f1db6966b4b3a5060d303",tool:{},unvendored_tests:!1,version:"26.1"},pandas:{depends:["numpy","python-dateutil","pytz"],file_name:"pandas-3.0.2-cp314-cp314-pyemscripten_2026_0_wasm32.whl",imports:["pandas"],install_dir:"site",name:"pandas",package_type:"package",sha256:"45ff57772cc2f366a8582c7d3097cc4e6676342ecd5a3c08184a43462d5a02ae",tool:{},unvendored_tests:!0,version:"3.0.2"},pillow:{depends:[],file_name:"pillow-12.2.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl",imports:["PIL"],install_dir:"site",name:"Pillow",package_type:"package",sha256:"e29838b7a756e4ee0f27a9cfa9a387ee0dfa2e9dd44be2dd595130b9f9d93ac3",tool:{},unvendored_tests:!1,version:"12.2.0"},pyparsing:{depends:[],file_name:"pyparsing-3.3.2-py3-none-any.whl",imports:["pyparsing"],install_dir:"site",name:"pyparsing",package_type:"package",sha256:"f0dd8225b5f8e945980b400bd465b4b90cb0498a2eede0d9dbea98372f6110c5",tool:{},unvendored_tests:!1,version:"3.3.2"},"python-dateutil":{depends:["six"],file_name:"python_dateutil-2.9.0.post0-py2.py3-none-any.whl",imports:["dateutil"],install_dir:"site",name:"python-dateutil",package_type:"package",sha256:"9b13365edf9c188f570baf9c540bbb3029ada2a2dacb9694b3659941693ee9e5",tool:{},unvendored_tests:!1,version:"2.9.0.post0"},pytz:{depends:[],file_name:"pytz-2026.1.post1-py2.py3-none-any.whl",imports:["pytz"],install_dir:"site",name:"pytz",package_type:"package",sha256:"b8249d6450146e0b61e6d710dc02ebb35a904796c4c2f97fe87d4ac5872db36a",tool:{},unvendored_tests:!1,version:"2026.1.post1"},six:{depends:[],file_name:"six-1.17.0-py2.py3-none-any.whl",imports:["six"],install_dir:"site",name:"six",package_type:"package",sha256:"228c50f73aa7addf2c2ccf2979c256802a59ab69cad8152b31b9443cc8140f42",tool:{},unvendored_tests:!1,version:"1.17.0"}},l={info:C,packages:U},W=Object.assign({"../../../../../../packages/course/python-full/contourpy-1.3.3-cp314-cp314-pyemscripten_2026_0_wasm32.whl":w,"../../../../../../packages/course/python-full/cycler-0.12.1-py3-none-any.whl":g,"../../../../../../packages/course/python-full/fonttools-4.62.1-py3-none-any.whl":k,"../../../../../../packages/course/python-full/kiwisolver-1.5.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl":v,"../../../../../../packages/course/python-full/matplotlib-3.10.8-cp314-cp314-pyemscripten_2026_0_wasm32.whl":E,"../../../../../../packages/course/python-full/numpy-2.4.6-cp314-cp314-pyemscripten_2026_0_wasm32.whl":x,"../../../../../../packages/course/python-full/packaging-26.1-py3-none-any.whl":S,"../../../../../../packages/course/python-full/pandas-3.0.2-cp314-cp314-pyemscripten_2026_0_wasm32.whl":j,"../../../../../../packages/course/python-full/pillow-12.2.0-cp314-cp314-pyemscripten_2026_0_wasm32.whl":N,"../../../../../../packages/course/python-full/pyodide.asm.mjs":T,"../../../../../../packages/course/python-full/pyodide.asm.wasm":z,"../../../../../../packages/course/python-full/pyodide.mjs":O,"../../../../../../packages/course/python-full/pyparsing-3.3.2-py3-none-any.whl":A,"../../../../../../packages/course/python-full/python_dateutil-2.9.0.post0-py2.py3-none-any.whl":I,"../../../../../../packages/course/python-full/python_stdlib.zip":L,"../../../../../../packages/course/python-full/pytz-2026.1.post1-py2.py3-none-any.whl":F,"../../../../../../packages/course/python-full/six-1.17.0-py2.py3-none-any.whl":P}),p=new Map(Object.entries(W).map(([t,a])=>[t.slice(t.lastIndexOf("/")+1),a])),d="pyodide-lock.json";async function K(t,a){const n=t.map(o=>X[o].size),e=n.reduce((o,i)=>o+i,0),s=t.map(()=>0),r=await Promise.all(t.map((o,i)=>b(p.get(o),n[i],c=>{s[i]=c*n[i],a?.(s.reduce((f,m)=>f+m,0)/e)})));return{[d]:new TextEncoder().encode(JSON.stringify(l)).buffer,...Object.fromEntries(t.map((o,i)=>[o,r[i]]))}}function V(t){const a=D(l,t).filter(e=>e!==d),n={name:["python-full",...t].join("+"),boot:B,parts:e=>K(a,e),keeps:!0};return{load:e=>h(n,e),async fetchAhead(){for(const e of a)await(await fetch(p.get(e))).arrayBuffer()},async run(e,s){const r=y(s);return u(await _(n,e,r.watch),r)}}}export{V as pythonFull};
