const db = require('../models/db.js');

//
const report= async(req,res)=>{
    try {
        const loaitk= await db.manyOrNone('select pg.maloaitietkiem, sum(pg.sotienguibandau) as tong_sotiengui, coalesce(sum(pr.sotientralai),0) as tong_sotienrut, abs(sum(pg.sotienguibandau) - coalesce(sum(pr.sotientralai),0)) as chenh_lech from loaitietkiem ltk join phieuguitien on ltk.maloaitietkiem=pg.maloaitietkiem pg left join phieutralai pt on pg.maphieuguitien = pt.maphieuguitien group by pg.maloaitietkiem;',[]);
        res.status(200).json(...loaitk)
    } catch (error) {
		res.status(400).json({error: err.message})
    }
};


module.exports={
    report
};