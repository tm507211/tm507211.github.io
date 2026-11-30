import{L as e,T as t,X as n,_ as r,_t as i,g as a,ht as o}from"./modules/shiki-B6CMAte1.js";import{nt as s,tt as c}from"./index-CztW7oWQ.js";import{t as l}from"./slidev/default-anszqVzu.js";var u={__name:`slides.md__slidev_15`,setup(u){let{$slidev:d,$nav:f,$clicksContext:p,$clicks:m,$page:h,$renderContext:g,$frontmatter:_}=s();return p.setup(),(s,u)=>(e(),r(l,i(t(o(c)(o(_),14))),{default:n(()=>[...u[0]||=[a(`h2`,null,`Reading an expression`,-1),a(`div`,{class:`cols2`,style:{"align-items":`start`}},[a(`div`,{class:`col`,style:{"align-items":`stretch`}},[a(`pre`,{class:`code`,style:{"font-size":`.6em`}},`type Expr = Lit(Int) | X | Add(Expr, Expr)
          | Mul(Expr, Expr);
\xA0
// An integer token is a literal. Otherwise read_int_opt
// consumed nothing, and read_line gets the word.
fn parse() -> Expr = match read_int_opt() {
    Some(n) => Lit(n),
    None => {
        let w = read_line();
        if w == "x" { X }
        else if w == "add" {
            let a = parse(); Add(a, parse())
        } else {
            let a = parse(); Mul(a, parse())
        }
    },
};`)]),a(`div`,{class:`col`},[a(`table`,{class:`tbl`,style:{"font-size":`.8em`}},[a(`tbody`,null,[a(`tr`,null,[a(`th`,null,`line`),a(`th`,null,`token`)]),a(`tr`,null,[a(`td`,{style:{"text-align":`left`}},`add`),a(`td`,{style:{"text-align":`left`}},`Add(…, …)`)]),a(`tr`,null,[a(`td`,{style:{"text-align":`left`}},`mul`),a(`td`,{style:{"text-align":`left`}},`\xA0\xA0Mul(…, …)`)]),a(`tr`,null,[a(`td`,{style:{"text-align":`left`}},`x`),a(`td`,{style:{"text-align":`left`}},`\xA0\xA0\xA0\xA0X`)]),a(`tr`,null,[a(`td`,{style:{"text-align":`left`}},`1`),a(`td`,{style:{"text-align":`left`}},`\xA0\xA0\xA0\xA0Lit(1)`)]),a(`tr`,null,[a(`td`,{style:{"text-align":`left`}},`add`),a(`td`,{style:{"text-align":`left`}},`\xA0\xA0Add(…, …)`)]),a(`tr`,null,[a(`td`,{style:{"text-align":`left`}},`2`),a(`td`,{style:{"text-align":`left`}},`\xA0\xA0\xA0\xA0Lit(2)`)]),a(`tr`,null,[a(`td`,{style:{"text-align":`left`}},`3`),a(`td`,{style:{"text-align":`left`}},`\xA0\xA0\xA0\xA0Lit(3)`)])])]),a(`div`,{class:`cap`},`prefix order, one token per line: an operator's left operand in full, then its right`)])],-1)]]),_:1},16))}};export{u as default};