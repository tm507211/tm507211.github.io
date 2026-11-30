import{L as e,T as t,X as n,_ as r,_t as i,b as a,g as o,ht as s}from"./modules/shiki-B6CMAte1.js";import{nt as c,tt as l}from"./index-CztW7oWQ.js";import{t as u}from"./slidev/default-anszqVzu.js";var d={__name:`slides.md__slidev_13`,setup(d){let{$slidev:f,$nav:p,$clicksContext:m,$clicks:h,$page:g,$renderContext:_,$frontmatter:v}=c();return m.setup(),(c,d)=>(e(),r(u,i(t(s(l)(s(v),12))),{default:n(()=>[...d[0]||=[o(`h2`,null,`Reading a catalogue`,-1),o(`div`,{class:`cols2`,style:{"align-items":`start`}},[o(`div`,{class:`col`,style:{"align-items":`stretch`}},[o(`pre`,{class:`code`,style:{"font-size":`.6em`}},[a(`fn read_names(k: Int) -> [String] =
    map(range(0, k), |i| read_line());
\xA0
// (course, a course it requires), read left to right
fn read_reqs(k: Int) -> [(String, String)] =
    map(range(0, k), |i| (read_line(), read_line()));
\xA0
fn main() {
    let n = read_int();
    let names = read_names(n);
    `),o(`span`,{class:`grn`},`let hours = map(range(0, n), |i| read_int());`),a(`
    let reqs = read_reqs(read_int());
    let queries = read_names(read_int());
    // ...
}`)]),o(`div`,{class:`cap`},[o(`span`,{class:`grn`},`green`),a(`: Planner only`)])]),o(`div`,{class:`col`,style:{"align-items":`stretch`}},[o(`div`,{class:`term`},[o(`div`,{class:`ok`},`names = ["intro", "data_structures", …]`),o(`div`,{class:`ok`},`hours = [3, 4, 3, 4, 2]`),o(`div`,{class:`ok`},`reqs = [("data_structures", "intro"),`),o(`div`,{class:`ok`},`\xA0\xA0\xA0\xA0\xA0\xA0\xA0\xA0\xA0\xA0\xA0("algorithms", "data_structures"), …]`),o(`div`,{class:`ok`},`queries = ["compilers", "algorithms", "intro"]`)]),o(`div`,{class:`cap`},`on the example input`)])],-1)]]),_:1},16))}};export{d as default};