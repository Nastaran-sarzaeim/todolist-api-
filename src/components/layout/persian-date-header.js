'use client';
import { useState } from "react";
import jalaali from "jalaali-js";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";

export default function PersianDateHeader() {
    const [date, setDate] = useState(new Date());

    const prevDay = () => setDate(new Date(date.getTime() - 86400000));
    const nextDay = () => setDate(new Date(date.getTime() + 86400000));

    const iranOffset = 3.5 * 60 * 60 * 1000;
    const iranTime = new Date(date.getTime() + iranOffset);

    const jDate = jalaali.toJalaali(iranTime);

    const formattedDate = `${jDate.jy} / ${jDate.jm} / ${jDate.jd}`;

    return (
        <div className="flex items-center justify-center gap-1 sm:gap-4">
            <button onClick={prevDay} className="px-2 py-1 bg-shade-2/30 rounded-2xl cursor-pointer"><ArrowLeft2 size={20} color="#000" /></button>
            <span className=" font-bold sm:text-base text-sm">
                {formattedDate}
            </span>
            <button onClick={nextDay} className="px-2 py-1 bg-shade-2/30 rounded-2xl cursor-pointer"><ArrowRight2 size={20} color="#000" /></button>
        </div>
    );
}
