(function () {
'use strict';
const VA_ID = 'ho_tro_tan_thu_hd';
const VER_GOC = '4.11.0';
const KHOA_CONG = {"kty": "EC", "x": "JU1R4iW8oHUO-ggBXQeHrZqZ2QZVCs8wyBvQvj1ss3c", "y": "fVnx402aRFoGOcIpvJfEWJfC7WfqSETvaUQ_UgpWMgU", "crv": "P-256"};
const KHOA_KIN = {"salt": "qbUC+EOix7k6nbEF/oXr2g==", "iv": "ZDjlHU1lviLtRlDi", "iter": 300000, "ct": "ZmrLHvKIAaM69OmRBgc+3/fA6erOK6H0+xw2p0SO7FQenl+0SGM0ynusI9v3bjFJC9w4cT6GgUOOAcLZc8DgyQbrnGjN3o9mzS6Xq7TvGvZBodzQnREQfkJBnYmcrZGPzCLnqHYHOqNFIQRztUFGku3AdlToaxHa1uU93D9VpGyDlyum5TeIcPOJz9KRD4Cjj35D874SsCImsg=="};
const KHOA_DP = null;
function HTT_CORE(INFO) {
'use strict';
const ID = 'ho_tro_tan_thu_hd';
const NAME = 'Hỗ Trợ Tân Thủ';
const NAME_FULL = 'Hỗ Trợ Tân Thủ 4.8';
const AUTHOR = 'Mèo Lão Tổ · Group Vạn Kiếp Tu Tiên';
const VER = (INFO && INFO.goc) || '4.1.0';
const ICON = 'data:image/webp;base64,UklGRmAUAABXRUJQVlA4IFQUAADwQwCdASpwAHAAPlkijEWjoiEeDlaoOAWEtgBOmUI/b9M/ID8nfkOpz9Z/rP6Y/tv7bfF3ji6F8jvmv/o/3/8j/mn/m/UT+kvYH/UD/ff4DrQfuD6hP2s/dT3g/+h6l/8F6gn9S/4PWO+gB5b/7w/CJ/bP+f+5/tUf+72AP//6gH//1DXcx+Z8B/x75n/Nf3Hz0MN/XvqHfMvwn/Q8ze/X5BahH49/SPNrgkaYeg1388A/WJyAv1p41bz72Av0B+xHuzf4f/y8x/6N/ov/X7hP85/uf/a9d32f/uF7Lv7YvDVXxC9rL5sRl6EHBE13viuYudbFE0N4jZRV12amIltGyC0SDSnrMNSwAEgmLySFtLeL31ABI9z/7lx8eN2ZcvD8BPsWbNwvuc/ucVC+ENPtiMdBqU78fhCUg4HGd2hdlmHms4K9kOsE/jYHaAUNqUEt63UbOdaU+zTN8ZfgZyqhR4H3tDmrPVR38TMIv9uLOvb3OMtKFt+dtyzCUalZ8ECn0JtzWTc6Danh38SEvgDTUJRxWbDmtKTTu6GTDx/UesfSE86H9kj7KDN3RUY4RC4G1VKyKOXzr+6YNwpRm+TQJzXtIxlpuJrQoH8WNs8QRSjXS8WK0Hms3kE0dR0T/o3/FPhCDD0xx6xckTgjqqPW67DDEfPN7/R9WwlGA6LAsdAlXsUP58b7bfiTEFyHMmQsN+0lHB6kBMynYpr3TkIMlj5wMP/oasAA2DdaXBmH+tWqGxuaxuHJwJ2y4H6nH5l1scdAf//wg78XV79L7njz/+fCs6TYmOPd5z82VN6Q4OAgmRaFS2hLOrOOfJLjYQeUXnB7Gh0y05z7V0RwPqQMT7p+3/devZOmI7lB3NLq3OP35AA7Rcb+SbByfvcr2IO2FrYtJNM0frpUjqZg0VvkqcDuysAP5G75SVdQGHGjnLX8rIYTYsujXON7ZuwHOtPqvzPf+hylKx+Nz6wx2R/Ge8O+G9vKVE5aJSFjTUUa2D9ruvNVWzx7NpFTVrmBddeHW1GC0NeGcWniyZcYw4gpLU6UdiF3gOQH3X0MErX6/ekfsxpj+CDNZ6t8j+Ys9BaHsTYo65lZlQOKFV7skM4j0V4dS38VlXHkzwV3bF/rwFBBq+oSIaIxuHsZoWKDjbJguX/8Pef8xnCkL5j7vAouEPHpoCMnI/Mnia/ZVDhPan/yod/W47aD+TebFd1vDV3AzGfJIxIZRSSrDWE4S1ff+Jmu8G0LhfgHvCFy5BYZ3ZqY1QA7RheyK5uZ65xqZOOUkutCgOI7z7KCFQMilf4lwy8T/vGzsj7i99PQD0hJweFDFSA/D/OtAyP/WWMff9YHIDizWcGhxkAkLUzFKhCzYaKZ6behe456+tEMSY+FeTFlbRsOcXuQHOdz7//ZyJUxWRlKqq/vycY3vwV/yFO/b+Bbx9hb0n5zpq5a5bJ2vVhb2lzJgTb4Scj0QvXARAzltg++Gy7flE+nGtOKKvUZeAkNd1mdFAyXiYgUAqZMS5vxKdFY+2L9vOMkrtOFxMmSEt4Kg77cUcelZGkQg7Z7Zmb3TmO49fsahKKUYYKc0YQFdfcW9K9ZVQQxIpfcuTPd9lvy+SbZDmpWGk4w+fs0ZU904nnkGrLASJJxDIWku5aZEU/uhpcaNz22w4/Y96NdkR6ymGRCg3mnL3GmSNsb3cX9dLA0c24PtxNI/WAoMUmbWbffb8IrQhodzrkoHyNydv/mZlMKycHmLOlu4zzuZzjFwpCLK64ehwnYeUoE27BtfENWt1dc1awkToojpSGR9S5ddAYR4LyppVEhGz+Pb5f0zu/f3hzCqPyREl3lJAHB/44GZRdxZ7+YOkY/oAO4hvN0c9HtwJOYKOqP7M0wUBTqi3TxYQR/0FfUPDMKnNCd/wexlhC/uvdhos+6LAECR6DsN6tLQsUcrGh7LTqYOQnE4fYSvr4UVlAawMXnsRA2Ox+T3YwRNdb8mT/lSJgItXIhZW8EE11Frt2IwoQhxUDRNNSiuf66LzYfkAZ2ype+8zsa7+XK4aGpCRSlkcK3mPgHwVep4zJwol7hm6G9KUBhd7OdwHb5zWuR+aAWIFjMG0/f50/9f6ytfT3Xsf+lk6cbBjw5LtzWC0lDl+VX1O6ul1KwR8gwQwQ3Ev/MG2G60xyH29MZai1h2hkILr/+pIt9B62/vkGZf7wCsrL5qDBXa1sCfWTErkk1EATA+ZMhXsr21CbaHqFQHs8WC1IsaQEOxuRJZBH4yqROpXs/9pReJS0i4fsKaD3ih4GO530bZKkcnArLilShW4KYGu1MbohRdcWidt7QAHNXjKtRX92ImxUtO2Dlu2FCWeckdm1Ci81rulj6r8qao3IxnMD400UrgJ1dYc4IBBlQkBtBkoxbwS8ltvGVX+7RaBl5mF1QMiKUQd3tOoAx0AMhLlpOXGHv/cMZ6LoKm7CUSVq9K+Cn29PQrHU9N97g3SBsTS9abtzY7NsfYXaV73xh9UMgYRy4Gh4+kybbfefsOODNfMXKWpHGfN8rVP9BFc7X2C+yhq/q0qiTmZykEiX0R8mGZJnVcUY9eiMvApLBvZqbR420egTXenuNSIzkjKTQNUB02xgnmZDxsO6lp/Cx1KgGhMFxHvpWl+69J0V8RxKoqrjl7aF+hIhyvzp9jiBDytrdOeHln/FzvsWMF8qJ/ynIXfTcAVYbfItg5joz1KbFKQTZknHBXCIhUf7S+++xu+mFHJGe1+/gJX6zjXz6Fg1pyc2OxcB5wnk2oOrMtBgIZX4MAP1cxLfFwuCfxT4ockkN8tQ9d1ZKwDpjaGi6WWSpwLelSYpOjurG9Hoc0HtsRCcHnHoUAyDjRCuw/h8k+astV9xBa1kurtGtYkq7fwgXKO+pR8/OIB4H89Z8xdI0TIdd+AYd4eZsQNTXnmmkS9f5uMjaZA8bFLdFCLfERUFPhZcfzOzStePj80NZcJCYzRoiyTS2QzmmFJ+gL7MpFhyVhOfQPt+whXxG97ZizmmVF0gRwb1y7kCz6C3SSxlM3RMcZNgjQ/9MNry7p9hu/iY1ey+r9kq5WY44Y0NO1dAaLp+U8NYgJPtrD45s4ZvA7D7F0pcaHQSAVd/tUcOKezBAIrRuYLwq64EgnSZ5QGf+c4Q5j3ORThdxbBDIpnt+0cT6f9Qnlf5AFwFE5P4KQgrpyJWiBml8EKeoZAWKQ8ifTvgCI7CqFA/DzN1eKA2WydwUtxlyQIS9SCFdBLrOlEZ9dLABE30xrrlGX6MK3Mxyp5gdtaoBGmh1+Fwm0B/Jgof3MixnvONsiysgSNV4kUDGEO3+VoX5Tvhw5BlRKWoLYbw11nKhN0kXrn79p53wysdAnTMoVGKWVLVux/WHbHI3nscift2UXws1acKwLPj2/el5q9lisSiGF9A3cX7dZaid2VaXYDntVeIwsEOWcFEr89Vw9R2x5F4a4UAWIlMzGE16YxO9jGpZjFv4D5Lkk0zMzcA/623kSac9aRszHENDyxyOC3XxpUMqBKssZF5Bg+0sOy1Z421UIBDa9IlJBaqe+e8oobqfm6muTiqH/aMfEMBiH0ZVaGFTGgIdLjj/DnL7LGfO5jUk+Rdbcs99WPrBWvZvBqevzzGrZXu6+F6jeYZMZAGFbJwNoz528F20zgszV1RbJRB3Iectt9vsHi8GbzuGOYR1LSj068wwRaUYatY/FqROJroQlPjf2vkKnNUgrDuxBTvFvN2MfV9I5vR3/4EPAChDeHThWqF3zDpJFlM99clX2yktJbtqbhz/ZXammGOHNW00EwVU3pFasAnE01VsbVt8KdM8Yv+dCrEPve8G9Pjl3O3eOETfPQMRFYq6nCNChm4vwVggqKThKb6QOMpr16T1HatNQh11mRb5doBNtOxQJ2jcHMcfl7yV+I196t7RbTB2gB8EYuXZu8PeA9707t3MvcdH+czveJkROcJwRkZkbdIULMMLohdj+L+lwtQXFn/r2+Q7EVUIUKvsMrHXjn9MBTpQ7a5BpWfVUhzf7bkJdFNvJYOcYQarNd2wVlFvl+PC7niUIpXCjF7jAWzRg/NBmNlWCIxA9pkSGXnqSElO5w+Ga0y0EwLJlOHjHlad7CdnfKlaIrai0dSZRCesU9+lQt7byAQjy3ZbkxBsXBVgC8YHTlaoLh+EOddyBdoarxqIBWakfsgEykdlrTo3mlorjJNRU6n3bg2K9KNwqeoPAm9V68LK2YzHY5nV8OlmWT5ae9RxDFCkHPLKRYpxYnPjLuQYleUqlnqMxlIZy/eDF5nnPripfbiWwRBOHyxyDL/80y/HQ81lRGEyL5uksl2xyRitd7P94eXa7SVjJpsk+pU59iKqkuGd7e5oer8q/ywzxoJ+hAGXJZ0GrTqWBfJCxx4KzS90gs7YnsaIdvFIfhhzu691pOjjnZJ4CL+fBPpUbCN2wMV5FGajUZTW6xI+uWV/qlSkdU2x0xIE2Q1gwUgGdNUN3OD0b8VzmvtwRzbakX1pibyBZI6AmakYyGIOxknlk2fO6CX+qZ/NwwCxUHx/RSEC/8fVxl6mSaUMaZqe1XvIbB8hjgd7SZYWLKso6qKCP+V1YcsxfB9epwMBjtW4I0CZqatUbrrTlPjc0m9PWy2UDgoIyJWebo2Nmwyo4ejallnddEBKAPJPRZ8/nPrDS4bU7TYd1e+Nxo6CveuaFiJMOK8kvYpiY4GsdlznMpUSPRHZv/bPuJSz8IYEzreMu3m0nIxX8LIx0DePOaXal58t3+BNw+4xOuf4mSqBri2q0SrM3elS5NFhE9hQSFEF30/SVJbVZ6+kppVj6BTdlFu6QcM2E5bf3lwfs3KuOucanhnBtcnERZ4L/56D/Nw3zyk3XBRGIHirlcVKTnwAbiZ3bjDEPaFHNrUEB7Hp+90Y87e2YHBL1uwxVSuEgtMBFjcaoDpB4T/K65xonck49kJOk1CA4GwoOIYI4PqwSqvibG5FQBlBXWNk5iZrGFlxv6Qi6cjcdz+Hp4ch35/QpaK4tL+9uRw6e5Zbik6q6RmhjbNzSg1+Uzkqa9J8uPFMKHgxlwsvuBwgPBz/4Ipl3lzhXNSeqBahJAu+32+21VaSNhBohuVmgu+LVk6l/owkrSdWOjsXN6ixOc+I2RqTvtgaUsyhYZ3IGmVENS+RoK/+vqwiLzTwizaOpuDhTWkZG5NKPq07wjM0dzrdtFL+Nvgo4HUG1/mdhHF+8z7J4BsN65En/7tVc6zm9+TuxGMJrPP1r3SXPtXqRgauxqmQAr779ONzV7DOK78PH8sDCypJ8scLtAldfT/C5pz6g3x6eEDZkSKG90Wz9Fh68ESYI3YAa9y5rEL1fWqg+fkfZ0MrxXRQlD7Ff5fAnEPb2QUcTZbVA/ka70pwwKPMwV/YdHXGM2yRN1mzMKd+yXf1iOLi1LCBKs4jh5o8Db6duKQtYJ8nRTa3lnFmkeizymSQp71dSnZSKgqxJ07Fu25HZqZyLsxIbFOchkAfPd2Da6rjTyS1LyuAhOnQgyA1Uox+Pfx4C560YozQzAQHrIVVIDlmbwzKiubDjUHZZOOpfQkn4IlAdmM/KXXTh5fbC5tJ/zggZ2v8U7zpURS0cHyiqxahzOMSlV78uq2BryCBk/gw4zyViwaKJC9ED4oBqJ/7fD3dbe0rhTsirAYDtHYjUtnhvSKKg+d2LDTx0Wln9G5HWv20SUsCHbBYSuqPypfcgcBoumxb9wKZA/SPG/AgY1bLiAoo/vnk3MSLSHGCkTNEmK1+7rX72YtWLat05JJ7Lq15IPexSdftD1gsbI4NvvRaksjPGnDPyFX+Q5Qdh49AyvcqqgejyoMPm8isePn3DFs8W1nP6bSMeTjFNVY8GlELkIsxcDbPxU97QKIOqgh/YPEMDwNoRDpv+mVE5rPX5PqoLeLy1OHACAN/iFKVfNfJ99l+ap8ZFB3M8TNk3gcDRHEkBovbVaQS2Y6PI4IAFkGvXXscNN4kgsYWJBj1B0fEsicrANhJXv8I6XpL7qXrM9MCjjNAmg0ul6C8EmxJa1pbzLFJVb62RsWrRhDLBC+65hlG94gAATEEaEhwaXREe8XOf5CCH+J2r7WwUovWNeu6rDO+SlSfouiQ319BSDV26YkaXm4Sbeiav7yOgm/C/n8PQI2OsAE72oCTIyqbmuqNdwsoAPFE79XgfGHo4i/M7LS6qbqJ9azLf+flGrCrC1a8Qgt2X2qXVFVJmkeH92YnEWO96Lj6ZgALtq9lANjQs8ysJgwkqTK5p2YS43xxu1+STrY0Efzqxcrp5zlQ8PGdaeZGMB9Sui//b/CsrkOT7pTeOWSsO7fUmPHa9AUW4lzM3mJcV7XZF14VHt8xBvX67i/J1V1E7AxSVpw+81pD+wUP+Nk4xmpGHWAyIrT2nI0dPlYJu1IRtugT97djx1KYDHoKBbr2pZQq/T9TR2a57Vwh43St6rTsv3Cv7U4vviqdBZZIqtyls/mjx5RUDY6thlhjb/CnvE4EY+fUeG/9sNc5t2CZRvbXyzZGe7vyk/p7/j8Fdt5CuYX2AhcnfeNrrVBcJ5ajDM5bM/xNNOJlxjqy45hJYE+FU3fgOVgXxuTx1hfS2UtCNhAwXei8GIZVBbWu18aEcDmLaFTN+WDgRc1ctqdOiF40BRFXRen+9DQGAcEkJvrPmXGEYxw77E6elRenaOVCuIZECULYkHmUk6Yy6Ec/oVFSBcKEg3ZIMuNSXZ0LPFmwkXPf7u5qPiyZwv4iPzryJdmr7ZaxyG/PzNPw3PFp65iR0R685ay/hukjx5Woaz2FviGuua0TN8KLQcW5NV42PGmmUFuzz/c4qnPL7BYTecAc0uSimX7D5qtNLfiO2b8HBBFU8MY3tb2j/kVcTJN8oSSA4yxSOsokcpY7bNkhblvQv3yTtFKK6MMWehD0BXJjEGR7sEmmy6l9Lez+ASjgAA==';
const LS = 'mod:' + ID + ':';
const PANEL = ID + '_panel';
const FB_GROUP = 'https://www.facebook.com/share/g/1ErnkjeDwh/?mibextid=wwXIfr';
const WIKI = 'https://wiki.vktt.cloudram.dev/';
const QR_MLT = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQgAAAEIAQAAAACLjVdSAAACYUlEQVR42u2aMdKcMAyFP8HOeDtzA+9NnJvBnixwE2+ZDncwA7wUZvf/UyW1iSrGhsJ6lp6ehIm/WMOV3uD0h5cS9AMctrWLm3069+vyh0nSQn4Qx6ekdnfrfQ0zQZKuh74d4BavBFFCh0mLm30KI/R1oX/7PIX04CnRHuw+3/01Y//zRn4EjQB7s7t8r/a0Ji3gp8dkMmjkVi/NEKXheujLzOxOjlM/AnbY6vI9d7zMzGrLdB9LRA3isA234N/LV0O/0W2/rx2vqBGMBtrsNcP0g2d9PNdqcTMEjb0kacNJSmGkvxz6SAetFggJ6IVJm1so/hnq4n100G64GQra6Gi14JWA2k77j9GwucW/q15JZ80fxqjq/HHY6hb36niZDeWb/Q75cQqgy1V9uu1mnZc0gtgb2mXtiuLrrTre39pC+9/uvjSHVLYvqPjapej9qEHY0W44zRQiuJw/DsBp9ilopEfQSouXUpRUGxOW9ocvt7//1u0JYxy4HvrQanGlDizowzs79EOF2WH32TpevYbS/GE1C1Mco8kuxoQm1OAWcvdZOoDchcT00/oKq77S/hrj0MNBqzczXjLzm75bWXWzL5lfqk8BvxVfLzhM20n7Ffb5/0UVbOA0vx5fob9a56UR+tpUgZmZWVeqHEQju+FmXg+iBrucBjrnQADRhjMaSnRMw7Mu9G+gBpfJcbKzytlv3H9lO3nwonMPnyDKjEY3XA5zkDTU2hHIFkeK3m+V/StM9mO6XtX3NQdKxOd5/t3nLsdUXz/oM9+fQ4oaEIdpw82ERBz6q/G+/f//4w/7DbkGwjwXO3nLAAAAAElFTkSuQmCC';
const STK_MLT = { bank: 'Vietcombank', so: '0041000355587' };
const QR_THE = 'data:image/webp;base64,UklGRhw5AABXRUJQVlA4IBA5AACQKwGdASocAlYCPmEwlEekIyIhoXR6MIAMCWdu/DjjMitJm7OvTu92JDYjlu9/yh/cX1nzb+j8WXtVznf4r1TeYP+tPSS/bf1Gfsv+xvux/8D9r/eJ/VfUA/qX+i9bD/neyR6DX7penD+6Xwnf2z/k/up7T///1jvyv/O/xg/b31afvP9r/HD++f6/zN/Wv3n8ef3G/x3344g7U/5h9g/tP95/Yr+1/sp99v5j+ufi//bv2g94f2z+D/1v5AfiB9hH5n/JP65+QX97/Zb8FIGfO6gH8e/lv96/u/7m/3r4wPr/77+bnuX81nuAfxf+bf4385v7n/////91f+LxXfpf/Y/Zb4Av5D/Sf9x/bf9B+0/yAf5/+W/0v/s/xnuz/Pv9P/2f9n+Vf2Jfyv+q/7z+//vR/n////6PIh6KQzcUaK4MhAvpx8C4TijRXBj0gCUBP70OjyyA6lcfAuFDUaLkIXYYUibg7Df9OPgW/3S4F/vo16O+obqpQSMOUYTnIjjOBl7XT/5U2wQqRKwgAtwqEg1MA3P+RJws1mdHWeYw1YMhAvp0NxQ+SRF0fPie8mN4oZx+p345gzpaigOykDQ49QZ2TKIwlhAvpyPG3uJ+68QOELkTXEy0ygtOMVctGGpv7LZrzXbC66cx7zq3YpQR8HFitssWaAvueTtrLBiVCTsirfYMGuUpdnQbUEOAfYVWOofLWWs6tDpRYfQzQ9XAz9vv8HPYjMXBYBlqsRXJY63v1hXFUJf/XuoKCb1ofa0QbQdURn+FvUa+udSu4Qis/KaJrSIYL31T2JxVhpUyutBh8b1D1SKwHe3t9iXGg+8sAeII6pablAehfrNq4jZswuEHeGD3UAjv2nkUd3RdBsyZXMudKkEsIF9VtUTcV2NxoE+SJv8DCNNyjxPWzipS3sfBxYrgk4CKtIb5TTzfwquPKDdhML3nPk4qjfKcHvz17Mc8l3KaD7FKGiX67dq06T9cZZ+bZgTXMDjVTUoI+BcJxRorhiOM2w7S/QpxT4dZS7TyuDMnWeSQSwgXVzNf5EAbbWI7fmWlu/ZSiKtkuD2wsdmc+TisxcluG6kIpYD8kJssw8L7WdnkSAThYbZRIH33Ck5LxNHcetTbgFy8rvYEpG5jQzJ93Js46Vlgq7OfJIPw6IpnOkZPYzNpSIniCMGpk7QyXzEYmNbcYe32641y5QwAiWGhQLLdizuWvTVMQfXkOkJeqsrkIvVT0YA9HN+IAkd1g1HxpieLWwXD6spk3K6niW4D9rhuOudI9IbrkQaCNQW4h4LEOsjL73nzLMly8XYb09px43M1f6LGM/J6vp3z2Sw8NHs830MWRqTgxApiPkZBenS5EuKD38WjEYw6U242tFagTsHXptgiQqULXhmKjsXpHc2doAzZrFFTu4SoouNL0Zbl6dLN/yDVMS0cxtnHerTXozP0xNq9Apt7IEdJfrevOv7ntWysOhqdq0GPm8bjfzwIJGEHIv7Wd/Uhgz1t7rfjrUgnl3fLowra0mzujjiDW/Ve81MHrKeH5/JwWSNol7Mi62xNN3EZKD96ylKiJRwbw6PVurx0tOvTGLw/xphJvC+ekRXPTWdfcTkGUYdvjsT4QIciTKFDkaIf0WKA3wggQo7kN5jtRspennDqKWdrmNAaRhkVQNsWSmmQYasIrhZp3uRtB0UIub/Gv03reGnLCybuYwhyOUuM3AUktzZl9hIG3OLoOXiQfQm8f6ekij6BQgdT8gBZNqWz/NzX0KrqJlnGe4k0ibmdS/pGExsAtQccFmJgX2j+G1EXVtHETme+rmf2HC7izz3ZWs19PTKYBPt7L4X/8jkYxVpSltMm8py5zH0fFZFzcda6Bcjd9ww0J5EMfVmOIUfS3ugYg4UAmlBhuNT3TJ9BrPGKe85ICm7uv2hK6HC2NRw5b3QpR0/Ji3/U8ewTR9KPNiZe0tcHCjmd452Utb46Yr1Dlk1mvFhqN/o4SfIMLWzrpsWrNSRd8YUZkYSWR19K9cxJet56bjTdHnPfXwdQX/9lfbwoY74bazyWX9f+Tac5YrQeO5fs+YcOoHdWQLWsAccMeuVM6t/sSMhidkTW0J9lNi0iYVSizWhfx+nFx4axMFBApPitlIoSgF5pQJVfhK5YFbqAkIulwlz6i4GZsTUzMY8xy4HeX24X8rt5x1HJFbU3jT5Hgz55Uit4WKMbBDzqOUJSuEViZrW22kVlsM6EaRVnzbHTa+0pT8FwD/MgBL31YZ0u7VA19XztHirmI0wB8aATihM6VUU54ZqGhWAmEb6vg98EpyoCOptPOqrvpDZ5dO5OqcgXF4R20SQYVSrb9ZGl6zTkVeCDIE5xDKtQWIeyEeoLeK0faDc5YLJl2q/f2Jn4LMMktvMZcKcPl0HYGi60kLDPpYb36+uKcI28AriaElWDIjzj8NQUmy/0BrDpOzXy9cs5lByC7laaOMjFgLuihKljb83a8jDjKZbmCy0T99Jd7G2+29chxoB48h90hjNUu34XanRXADdrxb0UslR4BR3Ny5/koZJ4BGzW90hIMoOqm3aG+ZSRrga/j5dr+zTLA2sYQ4sCbbql3hBqJl1Bfv9RJbScIkw8aqChUGLaezRYafcoEun4KHUj+SbYtgGiq+xyPgIU8pyPFChZ6SRFNbulOUgbGezuOav0c2675RhvLNlW5D3RfJ+AbjenuM6ucGhdwJ62+UDbNxRmXX1y0iiYomeY1Ej0y2F5OZMn96qRFvJPhewDojfodlfwD56UKkPG4898NKDSp/5DDTW27yufh3vfYsqM/U6yMwai5YGXvjV9MwHUPBZB1gR09+B76qL9OPqS1mItTOIzFzO2xZ0k+eJUjfjX2SWvBUlWn5a6tKteDTmIbsNmL8eePCQx9MzgmSBFyX5C0TaCGAo6wR/CWc7gcLPmrPMaiPk16QFaCwZVfTa41qJi28YLmuoNTrPOKcYeYAniKzalLzyY5iDvxXJIO1Pn+P8K4STkB7JR2YUp8w3/TtJVOM9JUIBSeC76CBqEQ0IPWBLGce2ag+jlHwVwgYyQTOKXtftC6XY+SkQSPvJrnH/s7H0JlF3Yy1TsIf8zGuWpwtn/qhxRorgyE5HcTcgGOObHRhMm0dEglydZ5JBjHqQSxEtL4RpAvgXNJFsXzZvpx9EWiuDMx8I36uDJOXFKCaQlhAf5vjarijYvEIJn2zEMAAD++94vuJ4L/lLFpHEXPK+pUQ9dFBdx+BwtcaXlJGhAMjVF6T2EQ8RYKMULMWfwgpSxxyIKcrcKYcCD4PqBy3EE72kIQ3/RQJgDnargVrfZ/RAFCK9LeR3EybjFqosR5JgI/+IJEzSxVzOlLYzD7EOVjmRSyvjfJzGxBGW9f8EQkxXSQkSb5s96HsnyddkC/69kH+RvxK4vGYM40daYNKVdQRHfclD5ZKk42HP61HTlmydVtizTz+dEXgvGgsJk4CfTKE/8M/1TksV4R9ykKcAX98xoSzSwUFS1NRpcoHyusuE4lmDp4bhVSu9K3b3+57F+0PI0hKDkZTyF/7np/Pv5TpLbyzFjOADhVVsh7tQLv/DXQd/TYal66dh4+tKZWQ6YZvlD1xC8+d2B8DQQV54hP9MYZe5HVeUdukI9Wt3xsXtBu9x/tdnXr1C4QBvDzqfj5zuBcJl9bMemv7lj1BG+5k5s6YJaBgO+1MyvzlbPLe6jb1wCX+xyoKOP/z6C0xWi7NPQ4WZItZFxZcNyeodL/cG2cwpuxUdEll+oIRQ7oeDnLI8E+cEhyOEXPKsglhqxukshAPamZFLuXRGpp58bTCtooIhg8FqVbfHa5b6vORS/GGgcgzNh9+jIuTEZlrLyodbnaRTJeO1DWVnu8w3e18Enu7nvZAlBMOXy4i28Cvci95FecTjqvzcq0iYigDaG1FonO3NZ6Ip34byJdV+LwYPphM+7Ug+eUYmLz/5u4gj7DG36+yaOgpPGHjLDQoaRxXH5ets6DJ9WZY1XLmKVBk9IQX7Clsi2vl5CyfmwcqVw24+KlpHKm/q1wDjNNchdh3lR+X0ivy28XzBikVpNJXaoWOuYs9CXmlTnKoUvygmbKuBZDkrN10aELeASwweUNyEz+qUWX7LEqIx4cZ52M74h7rkWf+DoJ2/EZMLGMlg0DjarSLhj66BLoS+P0PK6Yric//UDHM0UvTYpbbPSCnBnPyLwmgULMAKuULYkKTKnSA9mJ+VvaFhg/RsSwv4XrbXi/LUacP+pCt6n3K/+3ZcNA72g/Gr21+Z6DZPSdkM6XRvxwQWqp6qHJOgz+wumELK8NrXB44AAlV/7oaTYljLkP76NHXRKcu96TuQjyCQQ9vLwglSAA8aHlR5iBdASKcMC3isNCcUc93deWj5NUjCE5AiUhsmiOcqq/k9M80EMzkAan6xmki8XBHTevn+KvfjNQzzeYnS7MKfp701tm1XPTN82DFpkBs53QpZLTleorcP+HzKYGLceNjrYwy/rkPNomgpxmTFd4sX9L/LBz30bEEpG7k7QO+oqjsHbEfV7vgJiaH/X66LJddyCVclz44h80aaXjyZq0gCmNJw++LJTDZU6rAGfKUFO1h6dw9bIkzO4X2amIZQ0wCyi9G1srqXEoMaph6tOtQRBxHjWwDciPA1UHX0D8Ol7wOCuv2CceHTnPfridcz8ZN9/sco1GhqaZyYnUy7EbWBq6yfRfL88Htw0LlA24gXLBqquUbnd3+LIuAcSaBwr3xlgBm+kQPKZzgWE06IQInw8eQUL9z7q7vwEzYiBMQ+2v99v29L1BNYcvVXO1Qe3dZuoujJ66HC5iuzHJLAdWjxpVo+8GhD8y2gd/pBTK7KxuRaURRoXADaK1tmimn8L/QqHJxzGVETdU1dtSjlYXzZqqfKdvVz6PCYm88lUvTU37uadANY4w9SCvp5uR0WZ4QPx4Rho5I/QSoee1W7aumRGaqXs9BWG58kqp5x/dTyKEU/uao2hhN3hpLB2B6wKffsLWPqtBNzeoPk36+iPbE8euXHrgELNdWYqM/bfQgZUrOoO0ChC2QWaLurHNjEhWs8ftyOpnJwpddHauEo/Mmn1DXtzXmHx4LJuGNpQYjb0if6FV0xfAG0RmCkfInkuZZUJvZtXUYT1pFhRUdXa/Uip4A/iA9D9XtyoKSjZJ7vYz6tVq+zdmCcsWEgJ8XYIXXMknYb3m+iw6Saybty/tIbLp3ethfQLVM0ZplmQ+1hZXaadah1HRsVU2FoIxitRJV/o7FmANygaVQzW2C4lXo3MTYf6G/ypgLhBoJyoI8UC2q7Bl1yCbG/QtXiwSBJLtQ6Ty/+IYpd1LsezLVv1mwX5Tj41zfAFp8LykWZxtBxFTegQrIbleNgX/O6G1LrgQVt4qCvphc9Lx6izvPL9L3eU7rG3AqE0zqMJ3tq4FDg8+s1iJbE8wPkaQPLu2OJjLvxuYr1UilnafHh7KXC+IhYmTg4RrWYcTMQYQ7VfO/iM7jkB3+GbVBA6CK68VnTWVMNZ5tFZJ/yBOvTPh0UHtdGiiYGMlYqG+43Vs2FQ66B+TDKo/5xG0VK0u7OrmPpZd6uw458SMciaMKkcj9dsMpJiHZ2Zce+/yY0jRMluipqTIVMXAVaj1rtq+/xno2MLa4fuMqj3bfMbvoLNm0M5fpzyU4rO4S18iyvYAXOtBOBzHtOEA5xk1gypUENQcR9cb+r0A4Z7XLYlDKCrYlx4ZVxZ3hOVGefzct6ndUezXxZU/fPdgxS7C9reL4jPUEBbKJcpNfa3LSlVM18XzIAGIdPHdjKfMLh9EIq2+6LHgRfJ4jKWYzvXatNnfMExrpnpLVFFEhIrDnLj8tEv1+S23ixIbRczQuxaCAsm2F5zBEfTewb9SC5pFlR0x8BXDJtUE6XeePltsaaH55vaSYMNWBO6BjC1tEqiURV/2SdZyWHqzh7wB4hgd1Gk+cXwCdBUTycV6IwqRy10hh0lDpD5uEBTazH44I90Qq4/sN+VKOJOicBq45en9nO2iXc03n6qqnMIWgL4Gzca3bAo9B52Jf7XxTHzgGhvae/C3QaTeqWGtJUJmxpdYMAfnnlrB0YSNFvLuAwgmFyuHtGWlOH48Wn4L52RH8+u3cfRx1Pt7ybKg9IvjJKTHMV75/BVWzdm6VrIck5P6LxHq+tSlp5ykrf/9/5G2OY9viatQn15FOWBk2sS0C1aecMsIZyCowOAaRpXKWfbYot7wKtlB7T4sNalWhlg8JQtVLUKHgYIupjut78RLOv2mjBL43NxrQozz9QRB7A14jqUYYwT3A+w3McKsPbJWJM+b455jH55/xPK5ACbmhpBdz0ag5N65k9d6o8oLNvOxH3xoaEi9eXIikZBGp/kpH+xAYH4MYtIKKe7ziB9NF/P1wNAAshI/nYInvbg3fZ/6nFGEmi8ZOrJwaPcbv0PC2IvUsPrL5zfq7GU8mGV+DaaqlDaSMVq9GQn5pX/faH+tFpnO1yu6GIl+mF3fY7YUBkOfznyWuBXbtIRtrwSivZi9lSfkluSFXGHU0+gaGsyWp+VOEhUFizH7FPk3eh2i4J3eEYnwdJ7cDLGwaZXHKJdk+EPW1T/HVTlsRKVP332Mb9fmqBgcrLGvZPQyJ9l+BWRElHIFDi520HqwkeyKRSS0PGmxCN/FuwDZ1ydC51IWmunSS+saCIioB/KXtUZQMxNzmQyt4NmNTOjCRUK4EDN7DcjRQpR/ZkaGtz81YiKy11c88nsivEBXP0aPZI67Q9mBQNmVPdSqvJlBae85ACjeOODWZYN3FYudzI8FHxynzg5rWdwhd1wndgmd6/4lcFMar6S0bKH5wmWsO+kyqrsVvkWmdccpNA5l6xalPN9fYA1D8f3iztfVl4SgEQkHKaQdx1+YlSkv7k94PElrD6+S8fxlKkfBy7x1oypsn86l4aZYWBQzN9NMb5qzDq9SPaJKUxGAMqlB1pVCwqAy9zZMoBKMYV5k4UtttKE3XI3BNvyLCJknLyprP5cmPd32oaBNlVfBe5XqCot73JB/ueYai9GMG02WnO8vroVjnXqmO4S+TdqNCRsfgd2EJUON/3K70dVK0r3pgx7SkmV+eUxMbd4nS6ad9E7gfECWaiJk9e+qWzO6HQMchPHYPylLIBh09dy+SqvQKbsgOnrQBC5JcAMWZ3qFQ2ELECWuWl+MdZG/LTt/iNCBWqB/KcfJrI6mvk75x+4dxns9VcjvexgLZgjsy5APUi47cQ0GmeRn8KRlTWFTBK1hMdLOiSD7Oi6aDuyaAftaGmpGU0ZnELFYHVAeMMSGYnTOLWmcPj31H0LM9yW+zOSEhlWeEqJg8Cfk3n3fUgt5LEnFKXeo0iJyKwjc2Fg0v8xWLfBn3Yt7TMMJqialYhuwM4vXFnPFNsgzJRKMtR8aLxQo2JhCOXE4YfUp3c51C4REcKBks8/SIzWddv8vo1fexIciYbKuA7pWokaeG0AnNq5+kqN0ygaLMmSwAaVxKk7btRqoRouqFExEcSr0cQtKL08OaMYHzEZD64FXd9O8ZKSd7ujREC/+eNNd2lLhlJE+RADU4KOKn9QOJDz55OUHuRB72+1oOlI74AtVGMCyvQM+k0XLsE/TCXFHtW1juQvE2hdud+AOpSIpM7OjPdTm8VVYqjz9QUNVFb2PX4EJ3uaaQlXnH3kb4U9Q5tToZek/GbKef44J4Wed3rMgNTAKiHfGCfud4dreisWyFMmy6x/PSn7d1/LT4O/E91XKU1Us/E+epvN9XlMYy6s2+uS5R8vmPkZvjLTuT48Y4D9K1rPNCH0b5JSsuWlcjW2Eq2ppOFSkMhs16PefOs7tl1Zpi270gSX6LMmRaLRJQOCDMWjj2DnOH9IzuaDn5Xpfm7PbPRXRfaJPT1Ro9T6uk3hLtza7G6RISGvOEQ2bSHvVEOk9AO6SwZ4zg11lahy1PjgjQlmdE0gwSfDF+iR18Obb/30tp447iciYQL/1EU6uBbD/wZ5GcxI/W0k2P+8T3ehaTOtmADV+kLHA9U6z6QEMDHyNYG2Wv3IppxTG51ZaxuLk5kGp2F4xmg8osubSKFGJz/DcbOOD60qtxEgtTybtepui3kmuPSU+Ep3NvehWcgZNRfveAtxrQWG9qn1KU9Q9pXb0L3WBBv65FAkFBtIR+wFDxAZD1M6a21+kpw02d+nk4FavEWkqKpmlYH4e9Yw+5unxJ/su7eKN2y8ho6ZUFoR6Bu9SIvfGdcdaql0rNKyJfC9cjc2CKXIQN58bhHvrSbJqgK0ZqXOmbniogCZiTnR6uI6JIo68f2zjJcM/dx0ZHtv9h423LJJ/rIzNE8njadRoKnZpDt1/pf+CjsxT1T5kAdcDQuLp/F+wLuQPYylGcoUYnPlZ6QB6mq6t5QIULdgsV6Hvsf0gVzRPBMptMHXkGAwsGxd6R2mdaepIybJ9W0TBnWqC56x6s6LzROeBTFwBCHfquBYg/qkS0/4Ht/YrNb07ZGuNXvpCVcNl66maWA180Bj6y6O+DCaU/aOaMqCaw/p9R23OCaSgmG/NrG1BqiioRlc7vgf/Zr9dW9I6IPOfiaUmc6ok9E2hBfT0jquqA1QcyEoNICcLqHuP/ERM8UAZzhy78TQDOZQ9KKqa/v3ecZnDi0m4NhBoH91IFFHk4Lv+IX5huHtiGocc01LYUQl0XgKmi2MQctQyZ0CSOsWmWo0E8RG3pRVxXedom292x5PItreWt6qoDJAfhSbcuQlSthdaXsm/pZ3nlchoLKdLUc+95Tatm0JDT2vnPd0dHSMM4vFyiOdY/O4edRqtw6xDRdMfICigVn7DOQtr4FM+jXWGddkzBb4viO6I7n+1AHVL7+HTkLgH2xFZs/hNRXOXp7NRWNOtUu/AtG1mc9A+V4/lzlKCsKwq6AZ7oFLfacTaLkPNbga4jpX4XD/PmUdZQtpa+xGzQJCvFaWCzCfVAPb7IyVwRzu31khnnA1XPmddI4icxsn6XQI9Hgv+EiavEYeOTS3br26uNjBP4DT7GlSYcEwkkSFXBfICY0FJb7tvlhu5Dl28Ksr8Dh8L03PRoci5xNtCV+UfsqPeh2sOXUmBCXRj3wbnW99AWDByR4ZNpN0yaMBlrlFDdrp1XHbhCg4JwrqWWg9e6fup84HoGIuO11jbLNxma9ATzwcWIgPaNA889Sn5/zos6bmCGzHS7YYOGX3whIgyXdplPXdEijuq/KSkV2eE7Jd/Y4f0EDxQ4kYUZVoH+dwBMSWFvWsgjohjC/PaojNUg30EqxXzDRrbwR72L1fyCzeIpYWPMAVAvEiWfYJnF1j25pL4VEvy45kPUcnwwrnM4GTa5ChE4T+No/Hm84YPMVA6+nxyIqun4+bfUFW8yuyOgrkBgouFq7CdBVWsq0hxgXzExU+SdZl/8PXzB8jX7IPLf2JqYtQOSfCrJ8REDML0KVrqfzYX4vuapXFyU2T3IxrAi7oQR8LjAqoV1kAWPmsDEV9PEOLNGWDN9lfGAp/QLgiwdTx6D8vrUfYKFbxmhsOtKAr3+Cx9sFNEfSeRil6IZ2rcvpYPDvYhOAypoNTz4HBwnRYDfTl3uB3KFNCKzzLIsY/aHn89YRDAFuGbR3R+g1OsdLZ5iegejQkSWfdDsLtcQCDYpxg3zRcjqt6N4A6l9xDKbgIvyCVFA0s+Xx9QzI/bERkI4qhdBu4QTCmmyrKfkZ59kU9XKh1m8sIrBHRCWAFdbwVHJqVb1lhlSlOye12glBOpdURk1KU3hjfWo8GV6yDtCtv2GF4RJ5Kjs0vApHruFigsrssw5wKeoxl+3wcTweVj8Eqycnjrbi822/UquJwc22df4tLt6uSrMvgKYXdTVuehtwtqoX6H9E2+k3mRdGqgvzYztzGjOic1gcMlsTWf8/p40VMYM3sl5wy9ey2pZQ1a2AkUOQ2UCXvS/3JxT7J5SHGdrvCV+s9i/WqkJKsXYdZJU5W8hhxJIGLT7OmsyBKggQ00gRnKUDx0k2lrLmuGCnBGyZ68DXWQBaB9BgVOWpN9k8Jhk9PZd3/giNWqyfyufoZFRvb/wg4f9CkYDH9OVxNdufgbplpbewNLl8+7s5WzxZMkowOGjcdR4Grtql9T4NHDGPwQ/Iea61eVz8Vmd7+1VvAa1a6mZMMSWlzNy+zx+39/exgCiTRzGtXSfQZzTfAWWw+8HIGnFB72kb2w3tf5XvD1g8M9T1ZuE7993uHNE0KGYczHSPOKRx1BfUAkjnGgi5qSCfPBaYqZklFQsVVU0wxLJySvvcddT5cQ3Bw7oqqEa7w91y4oB6u74897WlglVGsuFemKfaeveoC/uHwrl4g/gYo4ieGPA9qt6265+LBgSpQXzhlPc+bsOEdvjiyA3wyOVIkhzERkO1jIql/a+NJJnKNIqV7iY7yCiGJ6S8xHh72nv9/T4n7VxxPMK6WsjQjRDAOCMvNsct1m/vBetO/wRlRn+CSzQO6oH5akSsXCDzXMEeUwbVMfvRqX3yW+6wnBrbUbFzE2tdSOpCkQ70dN52Y20ahle05GVhp4MZ3tBn9fZq7jdKB3IsoH8QD1bBu5b1A4PC+cGgdu7LstVwheKcPz69cmKaugaO07nHmVhE85UIcqFf/vNft0pWtUPCS1t4vphgZHNMue726vBhusv4cgOAtJjyAMfdxkFphuv0VxwxeQE8X2fz8ao3CZqRNvBVFUqjGnwuo8sh8icYBJcxc+drjuA+kJ08Ul2ZHZyCtALxN6/YkreH7o8Y6kniKtErh9rDEM2H3qkvuzy780qhnWa3eEnGj3W/YEcZA0JNjcbpKml//K/8pyL810tA9ORbapbV7dTuXb0E5cF3DRS2d23KHrDnPVo2EPQIzu7bcYBKrU74bKJ3UqlDDoC4inz+k/J2KAgTt/L3vsd9lPQPnxEgp8qjJzihj61MwIfAlnRCQitGqenXzSzGte4BEXeIo88bWInb7zlz9/wuJpTIHi87ZYB6j+nYZyKxPyT3GPgENxfNrEcLsSa5boH3L+zK6L60l1sYwLJe0cPUurjuIJDr19W8MjGhKcQBO6lW1YyJkNJuiIRwl06/y5vjcEFc6h7EIdCq0DyUVeam5OuMaA2+KFntJOlTez3YAZ6T5iuZ0cDgyhGf4fgOFh88gz71y7reTRU2DScxl3GUlGlZ4IcoWJL7hwGZ0+6xD0KNiKb6OoFWNoPNG4hvolprn8u18uWobZlvh024bkX+iQBW70Uu3ocdFZR5Q3cvS6JLJmuFBZzOuwid5RSP9HwZ7+mtVvaIxdV2gtLO+2uXb1yTy6uwvY5m/3KB5gPQQQN7i3nv98dguFXHFmaOJcVfxGOZZGPwPupk+QByYcFJ7qaDmMs0CM2t/kmqPvQOrJJlAaJF0LsvEYnBCCOVDVeCpJzV0v8hreCxUR8jxg/lbAbJP2+PDcknEgpxRWe9Q8jENzMHKQoyBtwK3Rs1WPtVNvIPVlyk+NcSXSnUlf2jxud238bNe4nptCFPTzW+vm+H/mKhtsaLkUCVkNsOSs7zf4ZmOuLeB+zSQrSMPiHQ+kdjCIIdI47LOMHVc4eMbJBRJewFjzbv4Eq+eweic3x+A+/hFAzeJKiZWFJ0/Qr+cKi+Otke0zfjRoC8DFx8gL0LyGMMcSsHGHiKE83wmctrg4IU/jeH8CvCWteaQp80zq79M+P9AVZ1pI5JXjdCIIH1FhprKX09sK56FxBxzKEZ/8TjZ8wf2dmIAPu8+PqpakvLZBlHCH7N8ndBzfPdbFYAcLAwsDgXMy5z5+kGlcuHfkReQeMMSGYnTOeYvzou7ERW6oeD5iogUszvbsKSzs8mlz8zx6bl3z5RfBZHPqcwczt64keqaH75/GxUeqBaZmQqb78sow2agxtOnlXYrL4D3t9lvkwArPW7nFS39xD7JNrf/huhjsKUQkz9/jM9Hlz5/G6xMbRG9ku/F6E7DxWmThx863UqECh68IbhBtsaeadocIhZBEWIoQpnepDLhpHxj/dnD6Ev1yCizIRv2r9aPOc0b+njcraYXDoxoNFU993D5rkVaMvAGlLF1KtdhO1dd8Ig36Vu1uSoCTBMrjgTn1MUV/IZAq7P6LC3K+A4FmEORCDf+tIzIJmeEAe1yBnASKcwRtoPwU8ajMTcZTBRQBPxfLhL5MXPalbi8jb5UslOHS3G6RAmyamWO24w+tsLycyt10hgTnr5EnbzVPCSm+EAp1CIOPDmBrHboVhX8OFGVzVHz3Tm4X6C6MELymP8NUOuz9qTK8QPUOJ0pxt8JzGpnwPbibj0m1lp5ybsRcZrGdtnwxYip0YVFHTNRLEXFpsWi6ruCouQc14a+bGTu5CombJxBYSVvLYTj9VCyeslTaalcZfaZvNS8n9PvVn8GIRQ1BEZGj3ZsjgAiilfOt+Ct48wFP9NitUStFDVcUFpigRCuCt1rHv0G8RjLxTW2BsFW5cy1PdB2jirhYx4njO+4hQWm1yf4LEj7Dom3FTspeQX+jbZd+A2iwsSBU8gxPKe875NiPWFcLwusFfJeqv1syecNGJ4m/9JgrRO0juOjfoGONn3Y5K//73kVFTEsRNnRiW9mNx3vANydBiLtu1khlyPJU6eYZ9aiem6W4UZdZx1GnSXrYj8Z2xYifNprEttDotgiSotcDWVmvLwsc1G8dz47YYBcdLSn3gvxkHYgWt/rtxEUbnNWRLdJvsUEFjxFhUtftkU5nFc4xG+XkH8TruOjsP1YHKkUQTm6kpdCXRd2CpvJtupVtA9imoQx8cpcVkyD2IqY02dIp/YO+aS0XlCIRr8DDiB14hg9k0CS+FY9ml49PqbojtyJo7bXodSMAT9EWztV/dc1kJrFhma1VShmeWuNz5PL4uy2rObf1PMS4KA9Z8YKPPBP0zLHV9/oCduoGLj4Pf2Qp/2QKF55Yujf7+gh7JJpL8moX6tzwmwotcCS5dO2QBf+Gbi5OtMGqfqobLcako6rOW1n84vkvTD6/Y41xNOEFdvLLg9XMqN3v2g7VpeIp7l0cTzv0eo0zXxFIE/q+leqaYMO3hqLbRBymGUriwaH9dvvnpqatUwF1NSxPnEXy3j7v43WVeXTlOUTAD6aBRFSNofxtwVr23MAusIdENM4p6Pg8+q3zx5v00JMMeovAq+zOaeSgWexnInxwOKlzUZDaMRB7y2XzIW+p3FnEqt63pqU+yA3Lp50T9OjcLu/r1oPK2RK5vn58cCLYC36ptZIVjhl2JIAt4/fGp0QZqOJR1Z11N3iljW5a5pcfPwpBfU58GtWLPvRwKs0o4Lkgq6nvXo+hVH2gkrvKcLeTPrFaCIHGH+0R0sXxIf/Dj1jW/kWmKIGTgXhKbhB7LyE8QAF5EXTJ86HKcvsx61FPMUP9gvcwAqQeoxyQ3Doy9PQiTYa+rp1dzYT+kKzPliiyQgQ2ELWQXchTl9dzxO+EWgtept441/57YFWX3W61jL46Vq88EWbISvkT0SfG+lSDfL96DoWFiasDyxJcCNIHS35x6DuQEyd0IO7v5X7t+Nq4VUW77CWWwTOu0Qh/qqSq2To80xupDSmCJCLezsl4cn793mYws6o9SVha3qry+FH0E8IX3pHneS7Mi0LFdg7s+ErsX+/LO10saZ/EgmT8JfXopqeYW+N7ibAcc51g0pTce5RdqTkb9FgmLe/88D5v6AjmRGL2l1sF2DnnpAlZkRdZrUK1p6foAF/8ljs/ObprXClECRN+iNyCxHkb9S14NZr1Bjs4h/cbIOxl5QPtIghvcSgifVSlPspD/UOejOQC+dspGojkVP5Jf1qf/IzbTg22y9zeRyORB8fdFN8EP9YTSWxB3FE8+5zgkJxmOQX/jhqjEaw5s7/jzp5+6mybuawH/2S1PkXJHgSMoe+VT+fNMXra0gWMSQ8TbMhNldmCJCrRkZK/McrigOD9kKoB2kvyO3SjQqgvUa7aQxgSGSIfjcBG2aJ7YaGV3UznoHS8A9Ybz/Hw6CTjd2J/ONGb6fLRTIVtDJAqeNSjhcwj6kP9X/GI1EUssRiBk1ssljBhUrTlz8A1M+8BoSWIBnAX05bEfFOzdHKJFTqEulSfSpFw9xc49++QUnDu2F4dydNQYCyKroyIS1tFkfv9ZyAPy/HTQfSbHNts/OPiFmgCMKOBBczquxg2NPWSK/PwY+YU/G2uRBgQL87TG454aMLmYOXFKxOtMUO9jTgDvcyHhVc0MVF/CJy63TJbMxx7VtWg7BcL3n0JyH0kGLED8Di48CF80v2mUGgUdr8hHr50JYF337w6GHqq3VYgtcjwultrjcAbiI44LZtWsgm4msvnz36Fx50XQkCYyleVO+PiayZGKngkbPzS3Uhy1/XGT7h60l4DjcujDbFgQSU1Jgb4McYHssgtRqHQ+6YwMTThJ62ZdNrltRkmLUd+paWWycv12Of+DlLQZ+afGo2VO8DTbzAwHDlMXd3U+13wjUPA97r+dqi2kV9lE9wguOWAYag1dS5/QdOqKu8S/G67ESp54V2cDxTYs/SR9Tb7RxKGxBNBFbM7pJgxFl7wkpEwekl9j/UQX27t/IiNOz8yGdmPJbKASY0RtmTtUM9wDVzIVRl0x4/HPrYU+bWHWKY3rH+i5hGd/UmvIBaoGgbEFRDINOar8xpIG/WRC5rImIEaqzB5b+xNTFqLTY+3Y2nf9NZ+y+Yv5c0VmUQGOcYfvB6vb826ZuJH68mwu8Y0SxeDSXNP7wKk+C+SGTtWgiISRZjwyWCuMfrE2UwA0uMP2eQWBH93ZDCkwIOxPmi1WLZgNBluDtpZYQ1O/2ugR3Oc9w3EtcsWJrdkkQbM1hhJVh1zJcgjJTCrGy4+tb8flCI3wO1D+mKz/G8UtKJcxuza8TJ2McQySSrQNfo6QFGuSR5tl1HcDAW8TJUi4lUVdMsZJR9tr4jQNc5V9Rig3MsJM+PS3K4f0ee85DgwGDTdJ6FouQrAjed/7v9YRfwvGw3/BERMhSWC7ZqCbSkd5FkWK81ndIQGWI05TEa81fByewA6RAd2vUAbZns37QyRxd5CYRg57WDiPATnTW0lmTcNgIDPw5DHRBHMTqmPKPgdVGZiu3BYvdcgvmz71p4iMlZP7q4FhPMAxzCLUpMYYQNUy0f8g32YDbzpmxSL1qRpfrnHDTEO3EtS8Qpz52QWH4sORU0Gg00bexE/dm6THDfyAU+zg3d6xQz0IdOSpvoK7Bpbt+Ee9r8+PZXvOkCx7d+PH7ZkNZm7n9pNcME6HYKkHnrN+1OlGcPLGKu6bkCZo9W8/m4eJk9dI6OiE5XCL0CPgv/cR+IwqEhgFD/dg5Nc5A5MQJbuBq7JbyDkdftwz5hZKMu2JmxuLh+WxX1Zhl0t9fQEx+sERRvBRmrlu7ZsUr2gBNMjKJayX2mQ+oSEOlm3GDL5A+ZRAyM7LJFplnTW5PMpex0DDcNwlpZ4BpLsD99eQqMyq8MMuNLQSLhWFsZWka7G7MMg1LPQz8EZMlBfXMu38IXTLUVx2e48cvg6Fw971kqR22VMaNlj/bDJzS77pJ+d/d9k2+4c0NcR42ho6f9iiurzxRJTRfO1/zS3PkyLYBkYrlYM4SUZ4KV6ACT0gaR8p5VJRpkcY4DfDsrPBlnanoh+BcyRqsiEF81bPx2BZzUgxAYu3ObWot22uDGI5smMYKZcbWzjt3jsbsIMBzbGqiNWXI9MgoVtq4GKsKH5yV+kPS+kpQBn6VrZak1XUPPw40mJvH7fSHZ1jwePE8BUj/eXa09weJqGKB8cjATOkIZGGXWC4dVKKJgpKTvHHhJ7MHAyxSw2yd04wAgHvdiwZ8zq+bZ9EoDrVI21wcLgoJQ/x83MLQmcQGaMzoPTq1cyQJHJTYksqm7UYw4Jv3yXBGABnRyqfDK7eV5yBq/h5mz1ic58tht2gX/0/tveuqO8os5ZzyuSbArwV2fEJDEbWQmFi+k2dGpW3E2AYBIsFLP7diiHDSSU+ZStrYQxXVFZJ9LR0SebfZLwbXeEJl608cuhsWbc6xQe3UvvX40DwNZXbippYjFbC53qA58uXnWn20DHEI36BJ+gyNcm2zLM1cTLb9hNnkUHljCpFP8eA1yxT4PLiL1OoRp2DWOC/y1Xv5HsJcd9iVqK6zM5pWnOFaO5mGxFLbxQympCvCCMmZvhzJQ+iNnOJ3odqUVDp4IPlG54kGw/GPyuDXgK8mWYCRD62x/Y9Xk3DioENAQuXJXoRr9SzN32dTqndGxKzpN+qqqpnlKv0nXHpf10gHkh7BCO4jV5YwQbwVzp5bOAfDPHmVAGGRMpCJ9dWl17IoJ0K6IF2a1+AYz/Tc9LHKALKRBjHASr0+T8PZRL0iIAY21/CXEZOzgrk9+PP4W2V4fbLNg10fTSBDmWhr34YegVUCFWh+ceNVShaa16prHYrr1VgmB8wkTIXW5M9uNWMSKVBot6svgUtZo2x3UWiSxf1VbpgQZayR/9QWM4Sh+bn2ViB04rdFViAuvl8Y4aX6FfbUIOcmhBSG273BnLjF4tAo0IuVPwP3u4VsgqoIlos292waUe0S+bxQt4e6rY9evtgRakwszq+OWkhRp8a56iKw/NGn9RPfE4emff916Tpd4UE5YGCe5kPqQ22FP22RAAMI/oNHbzZmUScukb2cRnJC1AX42jBjaKaabyNmI3bgfKAntvhp/c+oRUCmefCZn63XwLfxKPXycEDT2TcBSfrshlj7ftTYwVEOqO2aq7SEgSpuxtkloWYDE9EX0uFE6Eg5hDJOaWz4scUXNx0JgiSf6NiWG6B+XWBTQxwyWfMpM0lhnHciCbjI8b9l4327AGHZUoSjr+yPPuu1VNsRf52royU3sjyAI6bOF+NAVAVBR0H1Kw47LB6MuuK95vPQkRLUGjunfy44G+oTlxn9+5K5ACkWbYMr8lB+qCy60U810R07GjeRiAUmt1hVfakFIYA+8f44+gkTIPUaG00mY6YPjbfSylYKRCAzGOa2nuCk9dMwXTiLn+tf34oXHGd+1TeDw1kOUL34iPFDNUoXv40MD9MWEiGitsFUzmBddWOhs06mcz9K0biazg56iGm4QnOSr4Ek4iZfA0QXBVKYRoRCn3pc7ZeQOZY6F+54njCUew9Q8CQktSqti2oDyRnXsF1QiT35CmwjaxEDhNbo1yqyziw+uq4P4Dz2kPDSfGbwOPOW9+nt92Qq5YXxYlO7rIWmTjgvyG7kLJMTQAdbyWegMF9fAiMHR3B0tnxdxn/ocMpbfiTKPBGF9T2e6nTfeUXOevRVGFzprt5ttlaO+sIEzkvKZ632M4CfZh8ai8SbIYNEsg9dSn67AZqnxGEWpyLSnHemaBrdD3feMgl3iGuYvyBnDLaLDI6dsY9O4hfiepIwfARJg2mxX5unyOYt9bWN1KE7k9/M7vbeDGTkk/ivrPBdCcwWGAcOzOWj4VE7ZNvdX3cwOYpWYT9gemP8cNRCcbJF5jYZIPQj/7qbHbahRlE/Zf7HAI/UIQFQIij0CUq6auiuFEQFDtyZlgemfOeNq1ilCUQewrl0EWm0IoF3S8Ii2y1RhpfOXthiy+rodLt0dNbwgVFazcd+0rh4oO4XtHpX5IwazoLb61HhpUxP00o+5ywDUUy8Bs53C60Jc2fLw6AkJcct5PVmEf844w1rvekMTkvllmzPhfq/h7mu7HzcZ4rkRwpKojOjwYGwWg6Xb3W7IULvB1oTlLLNxggPHJpOvGg3pQ3kYBzPnwIzrbDasAyD3mbCOw+RaVlFRUbkqoGyE4VZBNCVxaUZk+q86kcReWKM46mbVzE/N0Fz/z48QpHJV1TAMY0LEL27E29oDvcYroiBDk/ijkm+29Hm0TSKV00cK+ORStvn1Dcvhry6QBfnm/Q9QYfOIyLPyZ94BQH8PicexW/pGEU386UqmWuBkwBnLjLuJ3Yvg5j7fCC1EBpihVzvOLFW6l+DTVxQhyKEXkBGp5axfR6OOepl4OcMjK2vSNO7FXUXJMJq8BVeRLwx/Im7RNl9R5WBUuanPTqNFhkc9tOGdNGEzyC32L8NRC9EuIhzZNDJNtx8L9DcrmLpzC1BMIJTP+s2dYSR8uLP6sZG/mogw4lLzkvp/AaXvZCx39H4fzZ3e5YWXB2J1I+oyxu7+jvN7+Rjm+tx3IUbHXkvJW8rsuFGOHGyI53DxS+bHzxxSodG5jLQLANS5E4/eXDf8gs9DRhtS2CgbUKNKoOi5vYA/UcCPTCPpA52AYxbqtE2+56YMYN85yQjCGSwzMOYE4RDWuJEFnF0ZWDQox8sM1AGfXCEyRnOedOIHFEIIPNOz4G4Q8GuYfpODOdUcAxh4s6RNKBEDWgssoCGc43sya7Gsw5hddXl66DowXPwmsEB29sjRI3E4MpMIZ2tgHQFucGpjIu8yYrgphXe+b+jJoLLsVh+FO4R/cTkNEMEpp4H9coVJueNj7MPaGsk7i/3WFnOXUYe99Gz1RpOGMIjZ9xrJ6nQlg6kjGhZ2yhsprhDPAKD2YNAYRUnj8QtagOUzA0mkqM2DhzJXvFAiOeFiK5GgahwdwCsIjmBnKgN8n7pwuR/FkBCS4XEO9MS/e0uSv6iOhMZMglx8tXfqDGUsxcnAI0k6N7LMhsjaBogtHL8hPer1SVZUa6elfJE9xbyP3o/6gLdNfz9zdjuL3c8c4NPAbBROtGO82982LFtsPA3CgPqpBSJhljHFZUz3nn73wXOAyndY1xbhiQkU/hYBcJNtdu1j/9mPfXZvjczUkrStY29Z4R6oFQqrEkGAZLOc0tMEKf9fSZWROOFmswMA8exaSFUWJovCy05Jb+kWbFNwmcW1oZXaeYc3Q7WoN2sSZVNo2InaxceczlptZeqnJgrBif4t8+2XT1V5O1H6gshW1p8Nul4PYLLo+qmoqgGt+H1wbLPtm/S+TjL4cyRnu+9Z8N6Sqnj+lLmGM+j4aI3wuLga2wkduAumvV+Q+ypkc3lC7kShX4q/DNXM78Ufi3DK+ZAp0s/tIGtJBj8rT4su/W1qwqFxb2eOfKlONnSbtYCWyP3sxAhcSNIHLMgIN/DROEHp/5jRNTZqY9tlblVpQYqjTfjsJUEUUoclaUjwCun5Qr50umvUo3MbxZ7mWZX+qjj+8u+7AfXWv9yy5+A1D173mPUW2aoQWK19+U9wsAQMxyFwwpfcadazzEllEB3LNnrr+6WBC5C0GgJAko6kc7sLZADTpmEpU9e4dD0DI1YtxYFkGy7cvZLmISvakOSC8/z6SAEJYIsf9HfQbgN+v6gJwMYOadeLQmFaqhWW1xJxnDthDLwjWua6tUsQslo0qtSp2wmcHqiflvg8O0d9xmETp+1hRvVdzdhShqAuNptWlQuwcppOzq0/dAdQ61Mvs1U89EghBi7axrGpvkUhcHSIBDhAoQk/R9TPeEZpDs2IQBUiAD4Td6GasFYUHarCed4IdSCgoRv4SBUPAfFkBTUT0SdPCVYtnuPCAdpxWT6MFgFAAAAA';
const DISCORD = 'https://discord.com/channels/1558849526528221196/1578112086309871746';
const VINH_DANH = [['🥇', 'Lê Kim Phước Tín', '✦ Hộ đạo đệ nhất ✦', 1], ['🥈', 'Dương Đức Thắng', 'Hộ đạo'], ['🥉', 'Nguyễn Quang Duy', 'Hộ đạo'], ['🎗', 'Ẩn danh', 'Một đạo hữu giấu tên'], ['🏅', 'Nguyễn Minh Quyền', 'Hộ đạo']];
const HORIZON = 20;
const REMIND = 1;
const SOURCE_LABEL = { enemy: 'Quái rơi', enemy_rare: 'Quái rơi (hiếm)', beast_clan: 'Tộc yêu rơi', enemy_family: 'Họ quái rơi',
loot: 'Bảng rơi trận', loot_rare: 'Rơi hiếm sau trận', encounter: 'Sự kiện', encounter_rare: 'Sự kiện (hiếm)', shelf: 'Cửa hàng / Đấu giá',
recipe: 'Luyện chế', sect_treasury: 'Bảo khố tông môn', forage: 'Hái lượm', special: 'Cơ duyên đặc biệt' };
const DP_ICON = { dao_lu: '💞', con: '👶', tri_ky: '🫶', ket_nghia: '🍶', bang_huu: '🤝', su_phu: '🧓', quen_biet: '🙂', doi_thu: '⚔️', hiem_khich: '😠', ke_thu: '☠️', tu_thu: '💀', phan_boi: '🐍', _than: '🏮', _thu: '🗡️', _all: '📜' };
const DANH_PHAN = [['dao_lu', 'Đạo lữ'], ['con', 'Con cái'], ['tri_ky', 'Tri kỷ'], ['ket_nghia', 'Huynh đệ kết nghĩa'], ['bang_huu', 'Bằng hữu'], ['su_phu', 'Sư phụ'], ['de_tu', 'Đồ đệ'], ['chau', 'Cháu'], ['quen_biet', 'Quen biết'],
['doi_thu', 'Đối thủ'], ['hiem_khich', 'Hiềm khích'], ['ke_thu', 'Kẻ thù'], ['tu_thu', 'Tử thù'], ['phan_boi', 'Kẻ phản bội']];
const BAD = new Set(['ke_thu', 'hiem_khich', 'doi_thu', 'tu_thu', 'phan_boi']);
let TT = null; let MOD = null;
const ERR = []; const ACT = []; const DISABLED = {}; const ERRN = {}; let LOI_BAO = false;
let CD_CUR = null; let CD_HIT = () => {};
const safe = (f, d) => { try { return f(); } catch (e) { note(e); return d; } };
const note = (e) => { const m = String((e && e.message) || e).slice(0, 300); try { window.__HTT_LOI && window.__HTT_LOI('mod', e); } catch (_) { /* bỏ qua */ } if (CD_CUR) { try { CD_HIT(CD_CUR, e); } catch (_) { /* bỏ qua */ } } if (ERR.some((x) => x.m === m)) return; ERR.push({ t: new Date().toISOString(), m, st: String((e && e.stack) || '').split('\n').slice(0, 6).join(' | ').slice(0, 900), tab: (typeof CFG !== 'undefined' && CFG.tab) || '' }); if (ERR.length > 40) ERR.shift(); };
const act = (x) => { ACT.push(new Date().toISOString().slice(11, 19) + ' ' + x); if (ACT.length > 60) ACT.shift(); };
let DEM = null; let DEM_T = null; const demGet = () => DEM || (DEM = lsGet('dem', {}) || {});
const demMuc = (ten) => { const d = demGet(); d[ten] = (d[ten] || 0) + 1; clearTimeout(DEM_T); DEM_T = setTimeout(() => lsSet('dem', d), 2000); };
const demChu = (n) => Object.entries(demGet()).sort((a, b) => b[1] - a[1]).slice(0, n || 8).map(([k, v]) => k + ' ' + v).join(' · ');
window.__HTT_MUC = () => (WIN.el ? 'mở: ' + (CFG.nhom || '?') + '/' + (CFG.sub['g_' + CFG.nhom] || '?') : 'khung đóng');
window.__HTT_CHITIET = () => 'Đang ' + window.__HTT_MUC() + ' · chế độ nhẹ ' + (CFG.nhe ? 'bật' : 'tắt') + ' · Hé lộ ' + (CFG.heLo ? 'bật' : 'tắt') + (Object.keys(CFG.tat || {}).length ? ' · đang tắt: ' + Object.keys(CFG.tat).map((k) => k + (CFG.tat[k].tu ? '(tự)' : '')).join(',') : '') + (safe(() => modDoiLuat(), '') ? ' · mod đổi luật: ' + modDoiLuat() : '') + ' · tự săn ' + (AUTO.on ? 'đang chạy' : 'tắt');
window.__HTT_SANLOG = () => (AUTO.log || []).slice(0, 40).reverse().map((x) => String(x && x.t || x).slice(0, 110)).join('\n');
window.__HTT_THAOTAC = () => ACT.slice(-10).map((x) => '· ' + String(x).slice(0, 70)).join('\n');
const lsGet = (k, d) => { try { const v = localStorage.getItem(LS + k); return v ? JSON.parse(v) : d; } catch (_) { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch (_) { /* đầy bộ nhớ: bỏ qua */ } };
const CFG = Object.assign({ tanThu: 'tu_dong', watch: [], tabs: null, tabsVer: 3, sub: {}, cuon: {}, size: 'm', phim: 'f', phimVer: 4, giuKeo: 3, fabCo: 1, diToi: 'ghim', tb: { canh: true, hen: true, chin: true, tho: true, thuong: true }, loiKemSave: true, thuTu: {}, an: true, fabNghi: 'mo', nhom: '', bieuTuong: 'theo', lookVer: 2, mauIcon: 'mau', coChu: 1, matDo: 'gon', nen: 'dac', boCuc: 'duoi',
san: { mau: { an_toan: true, ngang_suc: false, hiem: false, tu_dia: false }, dauDan: false, dungThuong: true, dungTuiDay: true, thoMin: 20, chanDuong: 3, gapBienCo: 'an_toan', chay: 'tu', toiDa: 60, uuTienTamHuyet: false },
reroll: { lc: 1.3, theChat: '', toiDa: 200 }, dinhVi: false, cheDo: 'tan', kieuMay: 'tu', nhe: 'tu', tuDongBo: true, heLo: false, heLoKieu: 'tu', heLoMuc: 'du', sangMap: false, map: { hen: false, canh: false, dibao: false, thu: false }, nhac: true, tab: 'tq', fab: true, fabPos: null, nhacDiBao: true, bao: 'quan', baoLoai: {}, baoVer: 0, dem: 0, loc: 0, demTuDong: false, daChao: '', winPos: null, mute: {} }, lsGet('cfg', {}));
CFG.san = Object.assign({ mau: { an_toan: true, ngang_suc: false, hiem: false, tu_dia: false }, dauDan: false, dungThuong: true, dungTuiDay: true, thoMin: 20, chanDuong: 3, gapBienCo: 'an_toan', chay: 'tu', toiDa: 60, uuTienTamHuyet: false }, CFG.san || {});
if (CFG.san.gapBienCo === 'lui') CFG.san.gapBienCo = 'an_toan';
CFG.reroll = Object.assign({ lc: 1.3, theChat: '', toiDa: 200 }, CFG.reroll || {});
if (Array.isArray(CFG.tabs) && (CFG.tabsVer || 1) < 2) { for (const k of ['td', 'ct']) if (!CFG.tabs.includes(k)) CFG.tabs.splice(1, 0, k); }
if (Array.isArray(CFG.tabs) && (CFG.tabsVer || 1) < 3 && !CFG.tabs.includes('uh')) CFG.tabs.splice(Math.max(0, CFG.tabs.indexOf('gt')), 0, 'uh');
if ((CFG.phimVer || 1) < 2) { if (['t', 'g', 'j'].includes(CFG.phim)) CFG.phim = 'f'; CFG.phimVer = 2; }
if (CFG.phimVer < 3) CFG.phimVer = 3;
if (CFG.phimVer < 4) { if (CFG.phim === 'q') CFG.phim = 'f'; CFG.phimVer = 4; }
CFG.tb = Object.assign({ canh: true, hen: true, chin: true, tho: true, thuong: true }, CFG.tb || {});
CFG.tat = Object.assign({}, CFG.tat || {}); for (const k of Object.keys(CFG.tat)) if (CFG.tat[k] && CFG.tat[k].tu) delete CFG.tat[k];
const CD_TEN = { helo: 'Hé lộ trong sự kiện', kiem: 'Kiểm tin · Hộp tin', map: 'Vẽ lên bản đồ', vn: 'Việc nên làm', tim: 'Tìm theo công dụng · phần thưởng', tran: 'Dự kiến trận (Hé lộ)', hang: 'Xếp hạng tu sĩ' }; const CD_LOI = {};
const cdTat = (k) => !!CFG.tat[k];
CD_HIT = (k, e) => { const now = Date.now(); const L = CD_LOI[k] = (CD_LOI[k] || []).filter((t) => now - t < 60000); L.push(now); CD_LOI[k].mod = (String((e && e.stack) || '').match(/mods\/([a-z0-9_]+)\//gi) || []).map((x) => x.split('/')[1]).find((id) => id !== ID) || CD_LOI[k].mod || '';
if (L.length >= 3 && !CFG.tat[k]) { CFG.tat[k] = { tu: 1, mod: CD_LOI[k].mod, t: now }; try { localStorage.setItem(LS + 'cfg', JSON.stringify(CFG)); } catch (_) { /* đầy */ } if (k === 'helo') try { xoaHL(); } catch (_) { /* chưa có */ } } };
const cdChay = (k, f) => { if (CFG.tat[k]) return undefined; const cu = CD_CUR; CD_CUR = k; try { return f(); } catch (e) { note(e); return undefined; } finally { CD_CUR = cu; } };
const cdDat = (k, tat) => { if (tat) CFG.tat[k] = { tu: 0, t: Date.now() }; else { delete CFG.tat[k]; CD_LOI[k] = []; } try { localStorage.setItem(LS + 'cfg', JSON.stringify(CFG)); } catch (_) { /* đầy */ } };
if ((CFG.lookVer || 1) < 3) { CFG.map = { hen: false, canh: false, dibao: false, thu: false }; CFG.sangMap = false; if (CFG.bieuTuong === 'game') CFG.bieuTuong = 'theo'; CFG.lookVer = 3; }
if ((CFG.baoVer || 0) < 1) { CFG.tb = { canh: true, hen: true, chin: true, tho: true, thuong: true }; if (CFG.nhac === false) CFG.bao = 'tat'; CFG.baoLoai = CFG.baoLoai || {}; CFG.baoVer = 1; }
if ((CFG.lookVer || 1) < 2) { if (CFG.bieuTuong === 'tm') CFG.bieuTuong = 'theo'; CFG.lookVer = 2; }
{ const SAN0 = { capMode: CFG.san.giuCap === false ? 'tat' : 'tu', capTu: null, capDen: null, boQua: {}, biVay: 'dung', xuTri: 'hoi', dichChay: 'tha', giuVung: true, vung: 3, khiVan: 'ne', boHac: true, dungKhiVan: true, mauMin: 50, dungDotPha: true, dungLT: 0 };
for (const k in SAN0) if (CFG.san[k] === undefined) CFG.san[k] = SAN0[k]; }
for (const k of ['pham', 'he', 'tc']) if (!Array.isArray(CFG.reroll[k])) CFG.reroll[k] = k === 'tc' && CFG.reroll.theChat ? [CFG.reroll.theChat] : [];
if (!CFG.reroll.heMode) CFG.reroll.heMode = 'co'; if (!CFG.reroll.tong) CFG.reroll.tong = 0;
CFG.tabsVer = 3; CFG.sub = CFG.sub || {}; CFG.cuon = CFG.cuon || {};
if (!CFG.heLo480) { CFG.heLo480 = 1; CFG.heLoMuc = 'du'; }
CFG.san = Object.assign({ giuCap: true, giuVung: true, vung: 3, anDan: 'nho' }, CFG.san);
if (!CFG.san.san462) { CFG.san.san462 = 1; if (!CFG.san.xuTri || CFG.san.xuTri === 'hoi') CFG.san.xuTri = 'tha'; if (!CFG.san.soVung) CFG.san.soVung = 8; }
if (!CFG.san.san461) { Object.assign(CFG.san, { san461: 1, mau: { an_toan: true, ngang_suc: true, hiem: false, tu_dia: false }, capMode: 'san', khiVan: 'ne', dungThuong: true, dungTuiDay: false, dauDan: false, uuTienTamHuyet: false, dungLT: 0, toiDa: 1e9, dungDotPha: false, giuVung: true, anDan: CFG.san.anDan === 'lon' ? 'lon' : 'nho', ht: { bat: false, hai: false, dao: false, thanThuc: false, amKhi: false } }); }
if (!CFG.san.hac480) { CFG.san.hac480 = 1; CFG.san.boHac = true; }
if (!CFG.san.san490) { CFG.san.san490 = 1; CFG.san.bqThuong = true; CFG.san.llDay = 'bq'; CFG.san.catCho = true; CFG.san.banTiem = false; }
if (!CFG.san.san464) { CFG.san.san464 = 1; CFG.san.mau = { an_toan: true, ngang_suc: false, hiem: false, tu_dia: false }; CFG.san.biVay = 'danh'; }
if ((CFG.sanVer || 1) < 2) { CFG.san.dungDotPha = false; CFG.sanVer = 2; }
if (!CFG.san.khongToc) CFG.san.khongToc = 'bo_qua';
CFG.san.ht = Object.assign({ bat: true, hai: true, dao: false, thanThuc: true, amKhi: false }, CFG.san.ht || {});
const saveCfg = () => lsSet('cfg', CFG);
const FNMAP = {}; const CPX = {};
const doLai = (k) => { if (typeof k !== 'string' || !TT || !TT.core) return undefined; const key = '*.' + k; if (key in FNMAP) return FNMAP[key] ? FNMAP[key].v : undefined;
let hit = null; const ix = TT.core.index; if (ix && ix[k] !== undefined) hit = { v: ix[k], m: 'index' };
else for (const mm of Object.keys(TT.core)) { const o = TT.core[mm]; if (o && o[k] !== undefined) { hit = { v: o[k], m: mm }; break; } }
FNMAP[key] = hit; return hit ? hit.v : undefined; };
const C = (m) => { if (!TT || !TT.core) return {}; if (CPX[m]) return CPX[m]; const base = TT.core[m] || {};
CPX[m] = new Proxy(base, { get(t, k) { const v = t[k]; if (v !== undefined || typeof k !== 'string' || k === 'then' || k.startsWith('__')) return v; return doLai(k); } }); return CPX[m]; };
const fn = (m, k) => { const f = C(m)[k]; return typeof f === 'function' ? f : null; };
const norm = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().trim();
const sai1 = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, d = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++d > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } return d + (a.length - i) + (b.length - j) <= 1; };
const khopTen = (n, q) => { if (!q) return 1; n = norm(n); q = norm(q); if (!n) return 0; if (n === q) return 7; if (n.startsWith(q)) return 6; if (n.includes(' ' + q)) return 5;
const w = n.split(/[\s·,()\-–]+/).filter(Boolean); const qw = q.split(/\s+/).filter(Boolean);
if (qw.length === 1 && q.length >= 2 && w.map((x) => x[0]).join('').startsWith(q)) return 4; if (n.includes(q)) return 3;
if (qw.length > 1 && qw.every((x) => w.some((y) => y.startsWith(x)))) return 3;
if (qw.every((x) => w.some((y) => y.startsWith(x) || (x.length >= 4 && x[0] === y[0] && y.length >= 4 && sai1(x, y.slice(0, Math.max(x.length, Math.min(y.length, x.length + 1)))) ) || (x.length >= 4 && x[0] === y[0] && sai1(x, y))))) return 1; return 0; };
const r1 = (n) => Math.round(n * 10) / 10;
const yrs = (n) => { n = Math.max(0, Number(n) || 0); if (n < 1 / 24) return 'chưa tới 1 tháng'; if (n < 1) return Math.max(1, Math.round(n * 12)) + ' tháng';
if (n >= 10) return Math.round(n).toLocaleString('vi-VN') + ' năm'; let y = Math.floor(n); let m = Math.round((n - y) * 12); if (m >= 12) { y++; m = 0; } return y + ' năm' + (m ? ' ' + m + ' tháng' : ''); };
const conNua = (t, nam, viec) => (t - nam > 0 ? 'còn ' + yrs(t - nam) + ' nữa' + (viec ? ' ' + viec : '') + ' (năm ' + Math.floor(t) + ')' : null);
const diMat = (ty) => (ty === null || ty === undefined ? '' : ty <= 0 ? 'đang ở đây' : 'đi mất khoảng ' + yrs(ty));
const tick = () => new Promise((r) => setTimeout(r, 0));
let CTX = null; let CTX_RUN = null;
const runNow = () => safe(() => TT.state().run, null);
const khoHam = (m, ten) => { try { const M = C(m) || {}; if (typeof M[ten] === 'function') return M[ten]; const P = M.__modPrivate; if (P && typeof P[ten] === 'function') return P[ten];
const V = globalThis.__tuTienPatch && globalThis.__tuTienPatch['core/' + m]; if (V && typeof V[0] === 'string' && typeof V[1] === 'function') { const i = V[0].split(',').indexOf(ten); if (i >= 0) { const f = V[1]()[i]; if (typeof f === 'function') return f; } } } catch (e) { /* bỏ qua */ } return null; };
const ctxNow = () => {
const r = runNow(); if (!r || r.ketThuc) return null;
if (r !== CTX_RUN) { CTX = safe(() => TT.game.readCtx(), null); CTX_RUN = r; }
return CTX;
};
const seedKey = () => { const r = runNow(); return r ? String(r.seed) + '|' + String(r.namBatDau) : ''; };
const placeName = (ctx, slot) => safe(() => ctx.world.info(slot)?.ten, null) || slot;
const explored = (ctx, slot) => !!ctx && ctx.run.daKhamPha.includes(slot);
const visible = (ctx, slot) => CFG.heLo || explored(ctx, slot);
let TY_KEY = null; let TY = new Map();
const travelY = (ctx, slot) => { const f = fn('world/travel', 'travelYears'); if (!f) return null; if (ctx !== CTX) return safe(() => f(ctx, slot), null); const k = ctx.run.viTri + '|' + Math.floor(ctx.run.nam * 12); if (TY_KEY !== k || TY.size > 3000) { TY_KEY = k; TY = new Map(); } if (TY.has(slot)) return TY.get(slot); const y = safe(() => f(ctx, slot), null); TY.set(slot, y); return y; };
const itemName = (ctx, id) => safe(() => ctx.content.items.get(id)?.ten, null) || id;
const REALM_MAU = ['#6d6154', '#3f7d3a', '#22707a', '#2f5fa8', '#7a3fa0', '#a8322a'];
const realmTag = (ten, cg) => { const c = REALM_MAU[Math.max(0, Math.min(REALM_MAU.length - 1, cg | 0))]; const s = document.createElement('span');
s.style.cssText = 'font-weight:800;font-family:Georgia,serif;color:' + c + ((cg | 0) >= 5 ? ';text-shadow:0 0 6px rgba(212,160,23,.55)' : ''); s.textContent = ten; return s; };
const huyHieu = (ten0, cg, dinh) => { const ten = String(ten0 || '').split(' ').map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1) : w)).join(' '); const k = dinh ? 6 : Math.max(0, Math.min(5, cg | 0)); const s = document.createElement('span');
s.className = 'htt-hh htt-hh' + k + (safe(() => cheDoNhe(), false) ? '' : ' htt-hh-dong'); s.textContent = (k === 6 ? '🏔 ' : k === 5 ? '✦ ' : k === 3 ? '● ' : '') + ten + (k === 5 ? ' ✦' : '');
if (k === 3) s.innerHTML = '<b style="color:#ffd76a">●</b> ' + String(ten).replace(/[<>&]/g, ''); return s; };
const REALM_ID = ['pham_nhan', 'luyen_khi', 'truc_co', 'ket_dan', 'nguyen_anh', 'hoa_than']; const REALM_NGAN = ['Phàm', 'Khí', 'Cơ', 'Đan', 'Anh', 'Thần'];
const nghiaCG = (ctx, cg) => safe(() => { const tn = ctx.content.thuatNgu; const id = REALM_ID[cg]; if (!tn || !id) return ''; const t = tn.get ? tn.get('tn.' + id) : null; return (t && t.nghia) || ''; }, '') || '';
const modDoiLuat = () => safe(() => { const L = (TT.state().run?.mods || TT.state().meta?.mods || []).filter((m) => m && m.id && m.id !== 'ho_tro_tan_thu_hd'); return L.length ? L.map((m) => m.id + (m.version ? ' ' + m.version : '')).join(', ') : ''; }, '') || '';
const tenMuc = (code) => { const [g, m] = String(code || '').split('/'); const G0 = GROUPS.find((x) => x.k === g); const I0 = G0 && (G0.items || []).find((x) => x.k === m); return G0 ? G0.ten + (I0 ? ' › ' + I0.ten : '') : ''; };
const giaiLoi = (x) => { const m = String(x && x.m || ''); const mo = (m.match(/\{mở: ([^}]+)\}/) || [])[1]; const muc = mo ? tenMuc(mo) : '';
const ngoai = [...m.matchAll(/mods\/([a-z0-9_]+)\//gi)].map((r) => r[1]).find((id) => id !== 'ho_tro_tan_thu_hd');
if (ngoai) return ['🟡', 'Có thể xung đột với mod ' + ngoai + ': dòng lỗi nằm trong code của mod đó' + (muc ? ' (lúc mở ' + muc + ')' : '') + '. Thử tắt 1 trong 2 mod xem còn không.'];
if (/dests is not defined|Can't find variable: dests|goiYTruyenTong/i.test(m)) return ['🟢', 'Gợi ý truyền tống lỗi ở 4.4.1–4.4.2. Đã vá ở 4.4.3, cập nhật là hết.'];
if (/Không có sự kiện|realmTrip/i.test(m)) return ['🟢', 'Game bản cũ chưa có sự kiện này. Mod bỏ qua, không ảnh hưởng (đã vá ở 4.4.3).'];
if (/before initialization|uninitialized variable|\bup is not defined|Can't find variable: up/i.test(m)) return ['🟢', 'Một mục gập vẽ sớm hơn dữ liệu' + (muc ? ' (' + muc + ')' : '') + '. Đã vá ở 4.4.3.'];
if (/knownArrays|teleport/i.test(m)) return ['🟢', 'Gợi ý truyền tống tạm tắt: game vừa đổi cách tính. Game vẫn chơi bình thường.'];
if (/'reduce'|\.reduce|retreatYears|be_quan/i.test(m)) return ['🟡', 'Lỗi tính thời gian bế quan' + (muc ? ' ở ' + muc : '') + '. Đã sửa ở bản mới, hãy cập nhật.'];
if (/Cứu hộ|cuu_ho/i.test(m + ' ' + (x && x.n || ''))) return ['🔴', 'Phần tính năng của mod bị hỏng hẳn. Nên tắt mod và gửi báo lỗi ngay.'];
if (/NetworkError|Failed to fetch|Load failed/i.test(m)) return ['🟢', 'Mạng chập chờn lúc kiểm bản mới. Không ảnh hưởng chơi.'];
if (/QuotaExceeded|localStorage/i.test(m)) return ['🟡', 'Bộ nhớ trình duyệt đầy: mod có thể không nhớ cài đặt. Xóa bớt dữ liệu trang khác.'];
return ['🟡', (muc ? 'Lỗi lúc mở ' + muc + ': mục này có thể hiện thiếu. ' : '') + 'Chưa rõ nguyên nhân, gửi báo lỗi giúp Mèo 🐱']; };
window.__HTT_GIAI = (x) => { try { const g = giaiLoi(x); return g[0] + ' ' + g[1]; } catch (e) { return ''; } };
const chuongInfo = () => safe(() => { const M = C('world/lookupTopics'); if (!M || typeof M.lookupTopics !== 'function') return null; const L = M.lookupTopics(ctxNow(), []) || []; const ob = L.filter((t) => t.group === 'obstacle');
const rieng = ob.find((t) => t.id !== 'obstacle'); const chung = ob.find((t) => t.id === 'obstacle'); if (!rieng && !chung) return null;
const ten = rieng ? ((String(rieng.name).match(/Mang (.+?),/) || [])[1] || 'chướng') : 'chướng'; return { ten, cach: rieng ? String(rieng.advice) : '', chung: chung ? String(chung.advice) : '' }; }, null);
const CG_LA = (cg) => (cg | 0) > 5 || (safe(() => C('kernel/realms').CANH_GIOI_MAX, 5) ?? 5) !== 5;
const changDuong = (cgNay, dinh) => { const w = el('div', 'display:flex;align-items:flex-start;gap:0;margin-top:7px;flex-wrap:nowrap;overflow:hidden');
const col = (dot, lab, mau) => { const c = el('div', 'display:flex;flex-direction:column;align-items:center;gap:2px;flex:1 1 0;min-width:0'); c.append(dot, el('div', 'font-size:9.5px;line-height:1.1;color:' + mau + ';white-space:nowrap', lab)); return c; };
const ln = () => el('div', 'flex:0 0 6px;height:1.5px;background:#cdb994;margin-top:5px');
for (let i = 0; i <= 5; i++) { const m = REALM_MAU[i]; const qua = dinh || i < cgNay + 1; const toi = !dinh && i === cgNay + 1;
const d = el('span', 'width:10px;height:10px;border-radius:50%;border:1.5px solid ' + m + ';background:' + (qua ? m : '#fff') + (toi ? ';box-shadow:0 0 0 3px rgba(232,185,58,.45)' : ''));
w.append(col(d, REALM_NGAN[i], qua || toi ? m : '#a99b86')); w.append(ln()); }
w.append(col(el('span', 'font-size:11px;line-height:10px', '🏔'), 'Chí Tôn', dinh ? '#b07d16' : '#a99b86')); return w; };
const realmName = (cg, tieu) => safe(() => fn('kernel/realms', 'tenCanhGioi')(cg, tieu), null) || ('Cảnh giới ' + cg);
const NEEDS = {
hen: [['world/the_gioi', 'knownWaits'], ['world/the_gioi', 'henKeTiep'], ['encounter/director', 'fadingNodes']],
lich: [['world/the_gioi', 'knownWaits'], ['world/the_gioi', 'henKeTiep']],
do: [['content/itemSources', 'itemSources']],
canh: [['encounter/auction', 'buildAuction'], ['encounter/auction', 'periodKey'], ['encounter/director', 'matchesPlace'], ['content/itemSources', 'itemSources']],
dibao: [['progress/relics', 'relicTakenFlag'], ['encounter/director', 'isRelicSource']],
nm: [],
dh: [['encounter/director', 'matchesPlace']],
tq: [['character/character', 'thoNguyenToiDa']],
cc: [], nk: [], gd: [],
uh: [],
};
const missing = (part) => (NEEDS[part] || []).filter(([m, k]) => !fn(m, k)).map(([m, k]) => m + '.' + k);
const HEN_C = { seed: '', m: new Map(), q: [], qs: new Set(), chay: 0 };
const henTinh = (ctx, slot) => { const kw = fn('world/the_gioi', 'knownWaits'); const hk = fn('world/the_gioi', 'henKeTiep'); const items = [];
if (kw) for (const w of safe(() => kw(ctx, slot), []) || []) items.push({ ten: w.ten, slot, hen: w.hen, loai: 'hen', biet: true });
if (hk) { const h = safe(() => hk(ctx, slot), null); if (h) items.push({ ten: h.def.ten || h.def.id, slot, hen: h.hen, loai: 'the_cuc', biet: true, key: h.def.id + '@' + slot }); }
let next = Infinity; for (const x of items) if (typeof x.hen === 'number' && x.hen < next) next = x.hen;
HEN_C.m.set(slot, { at: ctx.run.nam, items, next }); };
const henChay = (ctx, ms) => { const t0 = performance.now(); while (HEN_C.q.length && performance.now() - t0 < ms) { const sl = HEN_C.q.shift(); HEN_C.qs.delete(sl); henTinh(ctx, sl); }
if (HEN_C.q.length && !HEN_C.chay) { HEN_C.chay = 1; const tiep = () => { HEN_C.chay = 0; const c = ctxNow(); if (c && !document.hidden) henChay(c, 6); else if (HEN_C.q.length) { HEN_C.chay = 1; setTimeout(tiep, 1500); } };
(window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 1500 }) : (f) => setTimeout(f, 60))(tiep); } };
function henSlots(ctx) { const run = ctx.run; const nam = run.nam; const sk = safe(seedKey, '');
if (sk !== HEN_C.seed) { HEN_C.seed = sk; HEN_C.m.clear(); HEN_C.q.length = 0; HEN_C.qs.clear(); }
if (!fn('world/the_gioi', 'knownWaits') && !fn('world/the_gioi', 'henKeTiep')) return [];
for (const slot of run.daKhamPha || []) { const e = HEN_C.m.get(slot); if ((!e || nam >= e.next || nam - e.at >= 1 || e.at > nam) && !HEN_C.qs.has(slot)) { HEN_C.qs.add(slot); HEN_C.q.push(slot); } }
henChay(ctx, 6); const out = []; for (const e of HEN_C.m.values()) for (const x of e.items) out.push(x); return out; }
function buildHen(ctx) {
const run = ctx.run; const nam = run.nam; const out = []; const seen = new Set();
const add = (e) => { const k = e.key || (e.ten + '|' + e.slot + '|' + Math.round(e.hen * 10)); if (seen.has(k)) return; seen.add(k); out.push(e); };
for (const e of henSlots(ctx)) add(e);
const fade = fn('encounter/director', 'fadingNodes');
if (fade) for (const f of safe(() => fade(ctx, 50), []) || []) add({ ten: f.ten + ' (sắp tắt)', slot: f.slot, hen: nam + f.remaining, loai: 'co_duyen', biet: true });
for (const l of run.log || []) if (l && l.key && typeof l.expiresAt === 'number' && l.expiresAt > nam) {
const ten = String(l.text || '').replace(/,? ?còn [\d.,]+ năm\.?/, '').replace(/[\u0002\u0003]/g, '').slice(0, 80);
add({ ten, slot: l.slot || null, hen: l.expiresAt, loai: l.key.startsWith('realm:') ? 'bi_canh' : 'co_duyen', biet: true, key: l.key });
}
for (const v of run.viecNhan || []) if (v && typeof v.hetHanNam === 'number') add({ ten: 'Việc nhận: ' + String(v.ten || '').replace(/[\u0002\u0003]/g, ''), slot: v.slot, hen: v.hetHanNam, loai: 'viec', biet: true });
if (CFG.heLo) {
for (const d of run.theGioi?.dangDien || []) if (d.denNam > nam) {
const def = ctx.content.theCuc.get(d.id);
add({ ten: (def?.ten || d.id) + ' (đang diễn)', slot: d.slot, hen: d.denNam, loai: 'the_cuc', biet: !!d.daBiet, key: 'dd:' + d.id + '@' + d.slot });
}
for (const [k, y] of Object.entries(run.theGioi?.lich || {})) if (y > nam && y - nam <= 15) {
const [id, slot] = k.split('@'); const def = ctx.content.theCuc.get(id);
add({ ten: (def?.ten || id) + ' (bắt đầu)', slot, hen: y, loai: 'the_cuc', biet: false, key: id + '@' + slot });
}
for (const n of Object.values(run.nodes || {})) if (n && n.encounter && typeof n.hetHanNam === 'number' && n.hetHanNam > nam) {
const e = ctx.content.encounters.get(n.encounter);
add({ ten: (e?.ten || n.encounter).replace(/\{[^}]*\}/g, '…') + ' (hết)', slot: n.slot, hen: n.hetHanNam, loai: 'co_duyen', biet: false });
}
}
return out.filter((e) => e.hen > nam).sort((a, b) => a.hen - b.hen);
}
let SRC = null; let SRC_CONTENT = null;
let SRC_WARM = false;
const srcReady = (ctx) => (SRC && SRC_CONTENT === ctx.content ? SRC : null);
const srcWarm = (after) => { if (SRC_WARM) return; SRC_WARM = true; const go = () => { const c = ctxNow(); if (c) safe(() => srcMap(c)); SRC_WARM = false; act('dựng nguồn món xong'); DATA_VER++; safe(after || (() => {})); safe(autoSync); if (CFG.watch.length) setTimeout(() => cdChay('kiem', runChecks), 50); };
if (window.requestIdleCallback) requestIdleCallback(go, { timeout: 2500 }); else setTimeout(go, 600); };
const srcMap = (ctx) => {
if (SRC && SRC_CONTENT === ctx.content) return SRC;
const f = fn('content/itemSources', 'itemSources'); SRC = f ? safe(() => f(ctx.content), new Map()) : new Map(); SRC_CONTENT = ctx.content; return SRC;
};
function watchIndex(ctx) {
const idx = new Map();
for (const id of CFG.watch) {
const enemies = new Set(); const enemiesHiem = new Set(); const encs = new Set(); const encsHiem = new Set(); let chung = 0;
const sm = srcReady(ctx); if (!sm) { srcWarm(); break; }
for (const s of sm.get(id) || []) { const k = s.kind || ''; const fr = String(s.from || '');
if (k === 'enemy' && /^enemy\./.test(fr)) enemies.add(fr.match(/enemy\.[a-z0-9_]+/)[0]);
else if (k === 'enemy_rare' && /^enemy\./.test(fr)) enemiesHiem.add(fr.match(/enemy\.[a-z0-9_]+/)[0]);
else if (k === 'encounter') { for (const m of fr.match(/ev\.[a-z0-9_]+/g) || []) encs.add(m); }
else if (k === 'encounter_rare') { for (const m of fr.match(/ev\.[a-z0-9_]+/g) || []) encsHiem.add(m); }
else if (/^(loot|loot_rare|beast_clan|enemy_family)$/.test(k)) chung++; }
idx.set(id, { enemies, enemiesHiem, encs, encsHiem, chung });
}
return idx;
}
const SAN_MEMO = new Map(); const HIEM_EN = new Set();
function noiSan(ctx, id, body, srcs) {
const ct = ctx.content; const key = id + '|' + ctx.run.daKhamPha.length;
let L = SAN_MEMO.get(key);
if (!L) { const ens = new Set(); for (const x of srcs.get(id) || []) if ((x.kind === 'enemy' || x.kind === 'enemy_rare') && /^enemy\./.test(String(x.from || ''))) { ens.add(String(x.from).match(/enemy\.[a-z0-9_]+/)[0]); if (x.kind === 'enemy_rare') HIEM_EN.add(id + '|' + String(x.from).match(/enemy\.[a-z0-9_]+/)[0]); }
const tdc = fn('combat/loot', 'tableDropChances'); const nvCg = ctx.run.nhanVat.canhGioi || 0;
L = [...ens].map((eid) => ct.enemies.get(eid)).filter(Boolean).sort((p, q) => Math.abs((p.canh_gioi || 0) - nvCg) - Math.abs((q.canh_gioi || 0) - nvCg)).slice(0, 5).map((en) => {
let pc = tdc ? safe(() => tdc(ct, en).get(id), null) : null;
if (!(pc > 0)) for (const r of en.roi || []) { if (r && r.add_item === id) { pc = typeof r.if?.ngau_nhien === 'number' ? r.if.ngau_nhien : 1; break; } if (r && r.roi_quy === id) HIEM_EN.add(id + '|' + en.id); }
const slots = (en.dia_hinh || []).length ? ctx.run.daKhamPha.filter((sl) => safe(() => ctx.world.info(sl).diaHinh.some((d) => en.dia_hinh.includes(d)), false)).map((sl) => ({ sl, y: travelY(ctx, sl) })).filter((x) => x.y !== null && x.y !== undefined).sort((p, q) => p.y - q.y).slice(0, 2) : [];
return { en, pc, slots }; });
if (SAN_MEMO.size > 40) SAN_MEMO.clear(); SAN_MEMO.set(key, L); }
if (!L.length) return;
body.append(el('div', S.sub + ';font-weight:700', '⚔️ Nơi săn (quái rơi món):'));
for (const x of L) { const t = x.en.ten + ' · ' + realmName(x.en.canh_gioi || 0, 0).replace(/ Sơ kỳ$/, '') + (typeof x.pc === 'number' && x.pc > 0 ? ' · rơi ~' + (x.pc < 0.01 ? '<1' : Math.round(x.pc * 100)) + '%/trận' : HIEM_EN.has(id + '|' + x.en.id) ? ' · rơi hiếm' : '');
if (!x.slots.length) { body.append(el('div', S.sub, '· ' + t + ((x.en.dia_hinh || []).length ? ' · chưa khám phá chỗ đúng địa hình' : ' · gặp qua sự kiện'))); continue; }
for (const z of x.slots) body.append(line('· ' + t + ' · ' + placeName(ctx, z.sl) + ' · ' + diMat(z.y), goBtn(ctx, z.sl))); }
}
function nodeHits(ctx) {
const hits = []; const idx = watchIndex(ctx); if (!idx.size) return hits;
for (const n of Object.values(ctx.run.nodes || {})) {
if (!n || !n.encounter || (n.hetHanNam !== undefined && n.hetHanNam <= ctx.run.nam)) continue;
const vals = Object.values(n.vars || {}).filter((v) => typeof v === 'string');
for (const [id, s] of idx) {
const why = vals.includes(id) ? 'mang theo món' : s.encs.has(n.encounter) ? 'sự kiện cho món' : vals.some((v) => s.enemies.has(v)) ? 'quái rơi món' : s.encsHiem.has(n.encounter) ? 'sự kiện hiếm khi cho món' : vals.some((v) => s.enemiesHiem.has(v)) ? 'quái rơi hiếm' : null;
const chac = why === 'mang theo món' || why === 'sự kiện cho món' || why === 'quái rơi món';
if (why && (visible(ctx, n.slot) || ctx.run.daKhamPha.includes(n.slot))) hits.push({ id, slot: n.slot, why, chac, het: n.hetHanNam, enc: n.encounter });
}
}
return hits;
}
const AUC = { seed: '', cache: new Map(), busy: false, done: 0, total: 0, at: 0, places: null, sig: '' };
function auctionPlaces(ctx) {
if (AUC.places && AUC.seed === seedKey()) return AUC.places;
const D = C('encounter/director'); const encs = [...ctx.content.encounters.values()].filter((e) => e.dau_gia && e.dau_gia.chu_ky_nam);
const list = [];
for (const s of safe(() => ctx.world.slotsNear(ctx.run.viTri, 1e9), []) || []) for (const e of encs) if (safe(() => D.matchesPlace(ctx, e, s.id), false)) list.push({ slot: s.id, enc: e.id, cyc: e.dau_gia.chu_ky_nam });
AUC.places = list; return list;
}
function grandKeys(ctx) { // đại hội đấu giá: theo thế cục, kỳ = năm bắt đầu
const out = []; const run = ctx.run; const nam = run.nam;
const defs = [...ctx.content.theCuc.values()].filter((t) => (t.encounter || []).some((id) => ctx.content.encounters.get(id)?.dau_gia));
for (const t of defs) {
const enc = (t.encounter || []).find((id) => ctx.content.encounters.get(id)?.dau_gia);
for (const d of run.theGioi?.dangDien || []) if (d.id === t.id && d.denNam > nam) out.push({ slot: d.slot, enc, key: d.tuNam, nam: d.tuNam, den: d.denNam, biet: !!d.daBiet });
for (const [k, y] of Object.entries(run.theGioi?.lich || {})) { const [id, slot] = k.split('@'); if (id === t.id && y > nam && y - nam <= HORIZON) out.push({ slot, enc, key: y, nam: y, biet: false }); }
}
return out;
}
async function scanAuctions(onStep) {
const ctx0 = ctxNow(); if (!ctx0 || AUC.busy || !CFG.watch.length) return;
if (missing('canh').length) return;
AUC.busy = true;
try {
if (AUC.seed !== seedKey()) { AUC.seed = seedKey(); AUC.cache.clear(); AUC.places = null; }
const A = C('encounter/auction'); const ctx = ctx0; const nam = ctx.run.nam;
const jobs = [];
for (const p of auctionPlaces(ctx)) {
if (!visible(ctx, p.slot)) continue;
const e = ctx.content.encounters.get(p.enc);
let k = safe(() => A.periodKey(ctx, e, { slot: p.slot }), null); if (typeof k !== 'number') continue;
for (; k <= nam + HORIZON; k += p.cyc) jobs.push({ slot: p.slot, enc: p.enc, key: k, nam: k, kind: 'dau_gia' });
}
for (const g of grandKeys(ctx)) if (CFG.heLo || g.biet) jobs.push({ ...g, kind: 'dai_hoi' });
jobs.sort((x, y) => x.nam - y.nam);
AUC.total = jobs.length; AUC.done = 0; let t0 = performance.now();
for (const j of jobs) {
const ck = j.slot + '|' + j.enc + '|' + j.key;
if (!AUC.cache.has(ck)) {
const e = ctx.content.encounters.get(j.enc);
const b = safe(() => A.buildAuction(ctx, e, { slot: j.slot }, j.key), null);
AUC.cache.set(ck, { ...j, lots: b ? b.lots.map((l) => l.itemId) : [] });
}
AUC.done++;
if (performance.now() - t0 > 12) { if (onStep) onStep(); await tick(); t0 = performance.now(); if (seedKey() !== AUC.seed) break; }
}
AUC.at = nam; AUC.sig = watchSig();
} finally { AUC.busy = false; if (onStep) onStep(); }
}
function auctionHits(ctx) {
const out = []; const nam = ctx.run.nam; const w = new Set(CFG.watch);
for (const v of AUC.cache.values()) if (v.nam + 1 > nam) for (const id of v.lots) if (w.has(id)) out.push({ id, slot: v.slot, nam: v.nam, kind: v.kind });
return out.sort((a, b) => a.nam - b.nam);
}
const REFRESH = 5;
let DD = null;
const ddSlot = (ctx, ddId) => {
if (!DD) { DD = new Map(); for (const s of safe(() => ctx.world.slotsNear(ctx.run.viTri, 1e9), []) || []) if (s.dia_danh) DD.set(s.dia_danh, s.id); }
return DD.get(ddId) || null;
};
function relicPlace(ctx, e, slot) {
const run = ctx.run; const nam = run.nam; const nv = run.nhanVat; const B = C('balance/encounter');
const GUAR = Number(B.RELIC_WAIT_GUARANTEE) || 300;
const ns = run.noiChon?.[slot]; const since = ns?.relicWaitSince?.[e.id];
const lim = e.limits?.hoi_chieu_nam || 0; const h = run.history?.[e.id]; const cdEnd = h && lim ? h.namCuoi + lim : null;
const base = since === undefined ? null : Math.max(since, cdEnd ?? -Infinity);
const guar = base === null ? null : base + GUAR;
const node = Object.values(run.nodes || {}).find((n) => n && n.encounter === e.id && n.slot === slot);
const inPlace = !!ns?.suKien?.includes(e.id);
const refreshAt = typeof ns?.namLamMoi === 'number' ? ns.namLamMoi + REFRESH : null;
const gate = Array.isArray(e.tags?.canh_gioi) ? e.tags.canh_gioi[0] : null;
let st; let text; let when = null; let until = null;
if (node) { st = 'dang_mo'; until = node.hetHanNam ?? null; text = 'Đang mở trên bản đồ' + (until ? ' · ' + (conNua(until, nam, 'đóng') || 'sắp đóng') : ''); }
else if (inPlace) { st = 'cho_san'; until = refreshAt; text = 'Đang chờ sẵn ở nơi này: tới là gặp' + (refreshAt ? (refreshAt > nam ? ' · giữ tới khi nơi này làm mới, ' + conNua(refreshAt, nam) : ' · đã tới lúc nơi này làm mới, ghé lại game sẽ xét lại') : ''); }
else if (gate !== null && nv.canhGioi < gate) { st = 'khoa'; text = 'Chưa đủ điều kiện · cần ' + realmName(gate, 0).replace(/ Sơ kỳ$/, '') + ' mới xuất hiện'; when = guar; }
else if (cdEnd !== null && cdEnd > nam) { st = 'hoi'; when = guar; text = 'Đang hồi · ' + conNua(cdEnd, nam, 'hết hồi') + (guar ? ' · chắc chắn có khi ghé từ năm ' + Math.floor(guar) : ''); }
else if (since === undefined) { st = 'chua_ghe'; text = 'Chưa ghé · ghé 1 lần để bắt đầu đếm, sau ' + GUAR + ' năm chắc chắn có (đi sớm đỡ phải chờ)'; }
else if (guar <= nam) { st = 'chac'; when = guar; text = 'Đủ ' + GUAR + ' năm chờ: ' + (refreshAt && refreshAt > nam ? 'ghé sau khi nơi này làm mới, ' + conNua(refreshAt, nam) : 'ghé ngay') + ' là chắc chắn có'; }
else { st = 'dem'; when = guar; text = 'Chắc chắn có khi ghé · ' + conNua(guar, nam) + '; trước đó có thể ra sớm nếu may'; }
return { slot, enc: e.id, encTen: e.ten, st, text, when, until, refreshAt, known: explored(ctx, slot) };
}
let RELIC_SRC = null; let RELIC_CONTENT = null;
function relicSources(ctx) {
if (RELIC_SRC && RELIC_CONTENT === ctx.content) return RELIC_SRC;
const isSrc = fn('encounter/director', 'isRelicSource'); const byFlag = new Map();
for (const e of ctx.content.encounters.values()) { if (!safe(() => isSrc(e), false)) continue; const nf = e.requires?.not_flag; for (const f of (Array.isArray(nf) ? nf : [nf])) if (typeof f === 'string' && f.startsWith('di_bao_xong_')) { if (!byFlag.has(f)) byFlag.set(f, []); byFlag.get(f).push(e); } }
RELIC_SRC = byFlag; RELIC_CONTENT = ctx.content; return byFlag;
}
function buildRelics(ctx) {
const run = ctx.run; const nv = run.nhanVat; const flagOf = fn('progress/relics', 'relicTakenFlag'); const byFlag = relicSources(ctx);
const rows = [];
for (const it of ctx.content.items.values()) {
if (!(it.tag || []).includes('di_bao')) continue;
const flag = safe(() => flagOf(it.id), 'di_bao_xong_' + it.id.replace(/^item\./, ''));
const have = !!run.flags?.[flag] || (nv.tuiDo?.[it.id] ?? 0) > 0;
const places = [];
for (const e of byFlag.get(flag) || []) for (const dd of [].concat(e.requires?.dia_danh || [])) { const slot = ddSlot(ctx, dd); if (slot) places.push(relicPlace(ctx, e, slot)); }
const meta = safe(() => TT.state().meta, {}) || {};
const past = (meta.tienLo?.relics || []).includes(it.id); const carry = (meta.vatTheoKiep || []).includes(it.id);
const held = (nv.tuiDo?.[it.id] ?? 0) > 0 || (nv.choCat?.[it.id] ?? 0) > 0 || !!(run.tongMon?.storage?.[it.id]) || (nv.kinhMach?.manh || []).some((m) => m && m.item === it.id);
rows.push({ id: it.id, it, ten: it.ten, goi_y: it.goi_y || '', have, held, past, carry, taken: !!run.flags?.[flag], places, theoKiep: !!it.theo_kiep });
}
const RANK = { dang_mo: 0, cho_san: 1, chac: 2, dem: 3, hoi: 4, chua_ghe: 5, khoa: 6 };
const ord = (r) => (r.have || r.held ? 100 : 0) + (r.past ? 50 : 0) + (r.places.length ? Math.min(...r.places.map((p) => RANK[p.st] ?? 9)) : 8);
return rows.sort((a, b) => ord(a) - ord(b) || String(a.ten).localeCompare(String(b.ten), 'vi'));
}
function randomRelicEvents(ctx) {
const run = ctx.run; const nam = run.nam;
return [...ctx.content.encounters.values()].filter((e) => /^ev\.di_bao_/.test(e.id) && e.vars?.bao && !safe(() => fn('encounter/director', 'isRelicSource')(e), false)).map((e) => {
const lim = e.limits?.hoi_chieu_nam || 0; const h = run.history?.[e.id]; const cd = h && lim ? Math.max(0, h.namCuoi + lim - nam) : 0;
const gate = e.tags?.canh_gioi; const node = Object.values(run.nodes || {}).find((n) => n && n.encounter === e.id);
return { e, cd, gate, node, noi: (e.tags?.noi || []).join(', '), dh: (e.tags?.dia_hinh || []).join(', ') };
});
}
function buildPeople(ctx) {
const run = ctx.run; const groups = new Map();
for (const [id, n] of Object.entries(run.npc || {})) {
if (!n || n.chuaGap || !n.danhPhan) continue;
if (!groups.has(n.danhPhan)) groups.set(n.danhPhan, []);
groups.get(n.danhPhan).push({ id, n });
}
for (const arr of groups.values()) arr.sort((a, b) => (b.n.song !== false) - (a.n.song !== false) || (b.n.haoCam || 0) - (a.n.haoCam || 0) || (b.n.canhGioi || 0) - (a.n.canhGioi || 0));
return groups;
}
const relInfo = (id) => safe(() => TT.game.relationInfo(id), null);
function buildShield(ctx) {
const run = ctx.run; const nv = run.nhanVat; const out = [];
const max = safe(() => fn('character/character', 'thoNguyenToiDa')(nv), null);
if (typeof max === 'number') {
const con = max - nv.tuoi;
out.push({ muc: con < 20 || con < max * 0.1 ? 'do' : con < 50 ? 'vang' : 'xanh', ten: 'Thọ nguyên', text: 'Còn ' + yrs(con) + ' (tối đa ' + Math.round(max) + ' tuổi).' + (con < 50 ? ' Lo đột phá hoặc tìm đan / cơ duyên tăng thọ.' : '') });
}
if (Number(nv.thuongThe) > 0) out.push({ muc: 'vang', ten: 'Thương thế', text: 'Đang bị thương (' + nv.thuongThe + '). Nghỉ hoặc dùng đan trước khi đánh tiếp.' });
const bad = []; for (const [id, n] of Object.entries(run.npc || {})) if (n && !n.chuaGap && n.song !== false && BAD.has(n.danhPhan) && n.danhPhan !== 'doi_thu') bad.push({ id, n });
const locF = fn('character/npc_place', 'npcLocation');
for (const { id, n } of bad.slice(0, 60)) {
const slot = (CFG.dinhVi && locF ? safe(() => locF(ctx, n), null) : null) || relInfo(id)?.place?.slot; if (!slot) continue;
const ty = travelY(ctx, slot);
if (ty !== null && ty <= 1) out.push({ muc: (n.canhGioi || 0) >= nv.canhGioi ? 'do' : 'vang', ten: 'Kẻ thù gần', text: n.ten + ' (' + realmName(n.canhGioi, n.tieuCanhGioi) + ') lần cuối thấy ở ' + placeName(ctx, slot) + ', cách ' + yrs(ty) + '.', slot });
}
const hen = buildHen(ctx).filter((e) => e.biet || CFG.heLo).slice(0, 3);
for (const e of hen) out.push({ muc: 'xanh', ten: 'Sắp tới hẹn', text: e.ten + (e.slot ? ' · ' + placeName(ctx, e.slot) : '') + ' · còn ' + yrs(e.hen - run.nam), slot: e.slot });
for (const h of auctionHits(ctx).slice(0, 3)) out.push({ muc: 'xanh', ten: 'Món đang canh', text: itemName(ctx, h.id) + ' dự kiến lên ' + (h.kind === 'dai_hoi' ? 'Đại hội đấu giá' : 'sàn đấu giá') + ' ở ' + placeName(ctx, h.slot) + ' năm ' + Math.floor(h.nam) + '.', slot: h.slot });
for (const h of nodeHits(ctx).slice(0, 3)) out.push({ muc: 'xanh', ten: 'Món đang canh', text: itemName(ctx, h.id) + ': ' + h.why + ' ở ' + placeName(ctx, h.slot) + '.', slot: h.slot });
return out;
}
let SEEN = null; let SEEN_SEED = '';
const seenSet = () => { const s = seedKey(); if (SEEN_SEED !== s) { SEEN = new Set(lsGet('seen:' + s, [])); SEEN_SEED = s; } return SEEN; };
const markSeen = (k) => { const s = seenSet(); if (s.has(k)) return false; s.add(k); lsSet('seen:' + SEEN_SEED, [...s].slice(-400)); return true; };
let SAY_T = null;
const toast = (t) => safe(() => { act('báo: ' + String(t).slice(0, 70)); const host = (typeof WIN !== 'undefined' && WIN.el) || POP; if (!host) return;
let sy = host.querySelector('.htt-say'); if (!sy) { sy = el('div', 'flex:0 0 auto;background:#3b2e22;color:#f4ecd8;padding:5px 10px;text-align:center;line-height:1.35;' + F(12.5)); sy.className = 'htt-say';
const bd = host.querySelector('.htt-body'); if (bd && bd.parentElement === host) bd.after(sy); else host.append(sy); }
sy.textContent = String(t); sy.style.display = 'block'; clearTimeout(SAY_T); SAY_T = setTimeout(() => { sy.style.display = 'none'; }, 2600); });
const FEED = [];
const feed = (t) => { const rn = runNow(); FEED.unshift({ t, nam: rn ? r1(rn.nam) : '' });    if (FEED.length > 40) FEED.pop(); };
const NLOAI = [
['canh_co', 'Món đang canh xuất hiện', 'do', 'Quái, sự kiện đang mang món bạn canh.'],
['canh_dg', 'Đấu giá món đang canh', 'do', 'Đang mở hoặc còn ≤ 1 năm là đỏ; còn 1 đến 3 năm là vàng.'],
['dibao', 'Dị bảo sắp mở', 'do', 'Đang mở, đang chờ sẵn, đủ 300 năm chờ, hoặc còn ≤ 1 năm là đỏ; còn 1 đến 3 năm là vàng.'],
['chin', 'Linh dược chín', 'do', 'Linh điền ở động phủ có cây đã chín.'],
['san', 'Tự săn dừng', 'do', 'Tự săn dừng lại, kèm lý do.'],
['tho', 'Thọ, thương thế', 'do', 'Thọ còn dưới 10%, trọng thương, bản mệnh bị chấn tổn.'],
['tm', 'Tông môn', 'do', 'Tội sắp đủ mức bị Chấp pháp đường triệu về, việc tông giao còn dưới 1 năm.'],
['dl', 'Thân nhân', 'do', 'Đạo lữ, con cháu, sư đồ, bằng hữu qua đời (kèm ai giết), đạo lữ hay sư phụ kết thù.'],
['thu', 'Kẻ thù đột phá', 'do', 'Kẻ thù đột phá lên cao hơn cảnh giới của bạn. Thấp hơn thì chỉ ghi Nhật ký.'],
['hen', 'Hẹn sắp tới', 'vang', 'Bí cảnh, cơ duyên, việc đã nhận trong 1 năm tới. Chỗ không kịp tới (kể cả truyền tống) thì không báo.'],
['thecuc', 'Thế cục', 'vang', 'Thế cục trong thiên hạ (đại bỉ, đấu giá, tông môn tuyển đồ…) trong 1 năm tới. Tách riêng khỏi Hẹn.'],
['nuoi', 'Linh thú, pháp bảo', 'vang', 'Linh thú đủ nguyên liệu tiến hóa, bản mệnh dưỡng giai được hoặc có dị văn khắc được.'],
['tu', 'Đột phá, lên bậc tông môn', 'vang', 'Đủ điều kiện đột phá hoặc lên bậc tông môn.'],
['nq', 'Người quen', 'nk', 'Người quen đột phá, kết giao, qua đời.'],
['bq', 'Xuất quan quên đổi bộ', 'vang', 'Đã bế quan bằng nút của mod, xuất quan mà vẫn mang bộ bế quan.'],
['bc', 'Bí cảnh', 'do', 'Đang ở trong bí cảnh mà sắp hết hạn ngày; đại bí cảnh (Triều Khư) vừa mở gần.'],
['tvday', 'Tu vi đầy khi tự săn', 'vang', 'Tự săn vẫn chạy, chỉ nhắc một lần: tu vi đã đầy, lo đột phá.'],
['mod', 'Tin của mod', 'do', 'Mod tạm tắt một phần vì game vừa cập nhật, hoặc còn bản mod cũ chạy trùng.']];
const NGUY = ['tho'];
const NRK = { tat: 0, nk: 1, vang: 2, do: 3 }; const NTEN = { do: 'Đỏ', vang: 'Vàng', nk: 'Nhật ký', tat: 'Tắt' };
const NMAU = { do: '#b8322a', vang: '#c79a2e', lo: '#9b9384' };
let NOTI = []; let NOTI_SEED = ''; let NOTI_LIVE = null; let HOP_KK = 0;
const notiList = () => { const s0 = seedKey(); if (NOTI_SEED !== s0) { NOTI = lsGet('noti:' + s0, []); if (!Array.isArray(NOTI)) NOTI = []; NOTI_SEED = s0; } return NOTI; };
const notiSave = () => { clearTimeout(notiSave._t); notiSave._t = setTimeout(() => lsSet('noti:' + NOTI_SEED, NOTI.slice(0, 80)), 300); };
const HOP_CHIP = [['canh', '🛒 Canh đồ', ['canh_co', 'canh_dg']], ['dibao', '🏺 Dị bảo', ['dibao']], ['nguy', '⚠ Nguy hiểm', ['tho']], ['hen', '⏳ Hẹn', ['hen']], ['tc', '🌐 Thế cục', ['thecuc']], ['bc', '🌀 Bí cảnh', ['bc', 'tvday']],
['tu', '🧘 Đột phá', ['tu', 'bq']], ['nuoi', '🐾 Linh thú · động phủ', ['nuoi', 'chin']], ['tm', '🏯 Tông môn', ['tm']], ['nguoi', '👥 Người', ['dl', 'thu', 'nq']], ['san', '🏹 Tự săn', ['san']], ['mod', '🐱 Mod', []]];
const chipOf = (loai) => (HOP_CHIP.find((c) => c[2].includes(loai)) || HOP_CHIP[HOP_CHIP.length - 1])[0];
const notiShow0 = (x) => !x.bo && !x.lo && (x.lv === 'do' || x.lv === 'vang');
const notiShow = (x) => notiShow0(x) && !(CFG.hopAn || {})[chipOf(x.loai)];
const notiCount = () => (CFG.bao === 'tat' ? 0 : notiList().filter((x) => notiShow(x) && !x.seen && (x.lv === 'do' || CFG.bao === 'tat_ca')).length);
function notify(loai, key, t, sub, o) {
o = o || {}; if (NOTI_LIVE) NOTI_LIVE.add(key);
const def = (NLOAI.find((x) => x[0] === loai) || [0, 0, 'vang'])[2]; const ov = (CFG.baoLoai || {})[loai] || def; const base = o.lv || def;
let lv = NRK[base] <= NRK[ov] ? base : ov; if (lv === 'tat') return; if (CFG.bao === 'tat' && lv !== 'nk') lv = 'nk';
const nam = safe(() => runNow().nam, 0) || 0; const st = String(o.st || '');
if (lv === 'nk') { if (markSeen('nk|' + key + '|' + st)) feed(t + (sub ? ': ' + sub : '')); return; }
const L = notiList(); const x = L.find((y) => y.k === key);
if (x) { const changed = st !== (x.st || '') || x.lv !== lv; Object.assign(x, { t, s: sub || '', slot: o.slot || null, open: o.open || null, het: o.het ?? null, noi: o.noi || null, mon: o.mon || null, lv, loai, miss: 0 });
if (changed) { x.st = st; if (!x.bo) { x.seen = false; x.lo = false; x.lac = false; x.nam = nam; feed(t + (sub ? ': ' + sub : '')); } } }
else { L.unshift({ k: key, loai, lv, t, s: sub || '', slot: o.slot || null, open: o.open || null, het: o.het ?? null, noi: o.noi || null, mon: o.mon || null, st, nam, seen: false, bo: false, lo: false, live: !!NOTI_LIVE, miss: 0 }); feed(t + (sub ? ': ' + sub : '')); }
notiSave(); notiPaint();
}
const notiSweep = (nam) => { const L = notiList();
const nodes = safe(() => runNow().nodes, null) || {}; const conSK = (p) => { const nd = nodes[p.slot]; return !!(nd && nd.encounter === p.enc && !(nd.hetHanNam !== undefined && nd.hetHanNam <= nam)); };
for (const x of L) { if (/^co\|[^|]+\|/.test(x.k)) { x.gone = true; continue; }
if (Array.isArray(x.noi) && x.noi.length && !x.noi.some(conSK)) { x.gone = true; continue; }
if (x.live && NOTI_LIVE && !NOTI_LIVE.has(x.k)) x.miss = (x.miss || 0) + 1;
if (x.het !== null && x.het !== undefined && nam >= x.het) { if (!x.seen && !x.bo) x.lo = true; else x.gone = true; }
else if (x.live && x.miss >= 3) { if (!x.seen && !x.bo && x.het) x.lo = true; else x.gone = true; }
if (!x.live && x.seen && nam - (x.nam || 0) > 5) x.gone = true; }
NOTI = L.filter((x) => !x.gone).slice(0, 80); notiSave(); notiPaint(); };
const boQuaDem = (loai) => { if (!loai) return; const d = CFG.boDem = CFG.boDem || {}; d[loai] = (d[loai] || 0) + 1;
const def = (NLOAI.find((y) => y[0] === loai) || [0, 0, 'vang'])[2]; const cur = (CFG.baoLoai || {})[loai] || def;
if (d[loai] >= 3 && cur === 'do') { CFG.baoLoai = Object.assign({}, CFG.baoLoai, { [loai]: 'vang' }); d[loai] = 0; CFG.haCap = loai; act('tự hạ ' + loai); }
saveCfg(); };
const notiSeenAt = (gk, ik) => { let ch = false; for (const x of notiList()) if (!x.seen && x.open && x.open[0] === gk && x.open[1] === ik) { x.seen = true; ch = true; if (CFG.boDem && x.loai) CFG.boDem[x.loai] = 0; } if (ch) { notiSave(); notiPaint(); } };
const notiTargets = () => { const s0 = new Set(); for (const x of notiList()) if (notiShow(x) && !x.seen) { s0.add('td/hop'); s0.add('td'); if (x.open) { s0.add(x.open[0]); s0.add(x.open[0] + '/' + x.open[1]); } } return s0; };
function notiPaint() { safe(() => { const n = notiCount(); if (FAB && FAB._dot) { const d = FAB._dot; d.textContent = n > 9 ? '9+' : n > 1 ? String(n) : '!'; d.style.display = n ? 'block' : 'none';
const nam = safe(() => runNow()?.nam, 0) || 0; const due = notiList().find((x) => notiShow(x) && !x.seen && !x.lac && x.lv === 'do' && x.het && x.het - nam <= 0.25);
if (n && due) { due.lac = true; notiSave(); d.classList.remove('htt-lac'); void d.offsetWidth; d.classList.add('htt-lac'); } }
for (const v of [...LIVE]) if (v.root && v.root._dots) safe(v.root._dots); }); }
let checkTimer = null;
let FEED_SEED = '';
const QUIET = { until: 0, last: 0 }; const quiet = () => Date.now() < QUIET.until; const imLang = (ms) => { QUIET.until = Math.max(QUIET.until, Date.now() + ms); };
const ranh = (f, to) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: to || 1200 }) : setTimeout(f, 30));
document.addEventListener('pointerdown', (e) => { const t = e.target; if (t && t.closest && t.closest('.htt-win,.htt-fab,.htt-root')) imLang(700); }, { capture: true, passive: true });
const scheduleCheck = () => { clearTimeout(checkTimer); const now = Date.now(); const cho = Math.max(400, QUIET.until - now + 60, (QUIET.gian || 1500) - (now - QUIET.last));
checkTimer = setTimeout(() => { if (quiet()) { scheduleCheck(); return; } ranh(() => { if (quiet()) { scheduleCheck(); return; } QUIET.last = Date.now(); chayCheck(); }); }, cho); };
const CHAM = [];
const doCham = (ten, f) => { const t0 = performance.now(); const r = f(); const dt = performance.now() - t0; if (dt > 200) { CHAM.push({ t: new Date().toISOString().slice(11, 19), ten, ms: Math.round(dt) }); if (CHAM.length > 40) CHAM.shift(); QUIET.gian = Math.min(8000, (QUIET.gian || 1500) * 1.4); } else if (dt < 60 && QUIET.gian > 1500) QUIET.gian = Math.max(1500, QUIET.gian * 0.9); return r; };
const chayCheck = () => doCham('kiểm', () => chayCheck0());
const chayCheck0 = () => { DATA_VER++; const sk = seedKey(); if (sk !== FEED_SEED) { if (FEED_SEED) FEED.length = 0; FEED_SEED = sk; } cdChay('kiem', runChecks); safe(autoSync); };
function nuoiChecks(ctx) {
const nv = ctx.run.nhanVat; const ct = ctx.content; const FF = C('familiar/familiar'); const GR = C('familiar/growth');
for (const f of nv.familiars || []) for (const b of safe(() => GR.evolveBranches(ct, f), []) || []) { const mats = safe(() => GR.evolveMaterials(ct, nv, f, b), null); if (!mats) continue;
if (Object.entries(mats).every(([id, k]) => (nv.tuiDo?.[id] || 0) >= k)) notify('nuoi', 'evo|' + f.id + '|' + b.id, (f.ten || safe(() => FF.familiarDef(ct, f).ten, 'Linh thú')) + ' đủ nguyên liệu tiến hóa', '→ ' + (safe(() => ct.enemies.get(b.id).ten, b.id)) + ' · tiến hóa ở bảng Ngự linh của game.', { open: ['tl', 'nl'] }); }
if (nv.natal) { const N = C('character/natal'); const NR = C('character/natalRunes');
if (!safe(() => N.ascendBlock(nv), 'x')) notify('nuoi', 'asc|' + nv.natal.grade, 'Bản mệnh dưỡng giai được', itemName(ctx, nv.natal.item) + ' lên ' + (PHAM[nv.natal.grade + 1] || '') + ' phẩm ở bảng Bản mệnh của game.', { open: ['tl', 'pb'] });
for (const id of Object.keys(nv.natalRunes || {})) if (id !== nv.natal.innate?.id && !(nv.natal.runes || []).includes(id) && !safe(() => N.engraveBlock(nv, id, NR.RUNES), 'x'))
notify('nuoi', 'kv|' + id, 'Dị văn ' + (NR.RUNES?.[id]?.name || id) + ' khắc được', 'Còn ô trống trên bản mệnh: khắc ở bảng Bản mệnh của game.', { open: ['tl', 'pb'] }); }
}
function runChecks() {
const ctx = ctxNow(); if (!ctx) return; const run = ctx.run; const nv = run.nhanVat; const nam = run.nam;
if (CFG.tuThu || CFG.tuAn) safe(() => tuLamKhiRanh(ctx));
NOTI_LIVE = new Set();
try {
const W = ['tim', 'canh'];
const gop = new Map(); for (const h of nodeHits(ctx)) if (!CFG.mute[h.id] && h.chac) {   // 4.3: chỉ nguồn chắc mới báo
if (!gop.has(h.id)) gop.set(h.id, []); const a0 = gop.get(h.id); if (!a0.some((x) => x.slot === h.slot)) a0.push(Object.assign({ ty: travelY(ctx, h.slot) }, h)); }
for (const [id, arr] of gop) { arr.sort((p, q) => (p.ty ?? 1e9) - (q.ty ?? 1e9)); const h = arr[0]; const ten = itemName(ctx, id);
const dong = (x) => x.why + ' ở ' + placeName(ctx, x.slot) + (x.het ? ' · ' + conNua(x.het, nam, 'biến mất') : '') + (x.ty !== null && x.ty !== undefined ? ' · ' + diMat(x.ty) : '');
const hetMax = arr.every((x) => x.het) ? Math.max(...arr.map((x) => x.het)) : null;
notify('canh_co', 'co|' + id, ten + ' đang có' + (arr.length > 1 ? ' · ' + arr.length + ' nơi' : ''), arr.length > 1 ? arr.slice(0, 4).map((x) => '· ' + dong(x)).join('\n') : dong(h), { slot: h.slot, open: W, het: hetMax, st: 'co' + arr.length, noi: arr.map((x) => ({ slot: x.slot, enc: x.enc })), mon: id }); }
for (const h of auctionHits(ctx)) { if (CFG.mute[h.id]) continue; const d = h.nam - nam; if (d > 3) continue; const ten = h.kind === 'dai_hoi' ? 'Đại hội đấu giá' : 'Đấu giá';
notify('canh_dg', 'dg|' + h.id + '|' + h.slot + '|' + Math.floor(h.nam), ten + ' có ' + itemName(ctx, h.id), 'Ở ' + placeName(ctx, h.slot) + ' · ' + (d <= 0 ? 'đang mở, còn ' + yrs(h.nam + 1 - nam) + ' nữa đóng' : conNua(h.nam, nam, 'mở')),
{ slot: h.slot, open: W, het: h.nam + 1, lv: d <= REMIND ? 'do' : 'vang', st: d <= 0 ? 'mo' : d <= REMIND ? 'gan' : 'xa' }); }
const KK = new Set();
if (!missing('hen').length) for (const e of buildHen(ctx)) if ((e.biet || CFG.heLo) && e.hen - nam <= REMIND && e.hen >= nam && e.loai !== 'viec' && henGap(ctx, e)) { /* 4.9: lọc tuyển đồ khi đã có tông */
const kH = 'hen|' + (e.key || e.ten + e.slot) + '|' + Math.floor(e.hen); const batDau = e.loai === 'the_cuc' && !String(e.key || '').startsWith('dd:');
if (!batDau && e.slot && (safe(() => goiYTruyenTong(ctx, e.slot, e.hen), null) || {}).muc === 'do') { KK.add(kH); continue; }
notify(e.loai === 'the_cuc' ? 'thecuc' : 'hen', 'hen|' + (e.key || e.ten + e.slot) + '|' + Math.floor(e.hen), ({ hen: 'Hẹn', the_cuc: 'Thế cục', co_duyen: 'Cơ duyên', bi_canh: 'Bí cảnh' }[e.loai] ? { hen: 'Hẹn', the_cuc: 'Thế cục', co_duyen: 'Cơ duyên', bi_canh: 'Bí cảnh' }[e.loai] + ': ' : 'Sắp tới: ') + e.ten, (e.slot ? placeName(ctx, e.slot) + ' · ' : '') + conNua(e.hen, nam), { slot: e.slot, open: ['tl', 'mt'], het: e.hen }); }
HOP_KK = KK.size; if (KK.size) for (const x of notiList()) if (KK.has(x.k)) x.gone = true;
if (run.tongMon?.slot) for (const x of notiList()) if (/tuyen_do|tuyển đồ|chiêu thu đệ tử/i.test(String(x.k) + ' ' + String(x.t))) x.gone = true;
for (const [slot, v] of Object.entries(run.noiChon || {})) if (v && v.chuNhan === 'nguoi_choi' && v.dongPhu) { const ripe = (v.dongPhu.linhDien || []).filter((cr) => cr.chinNam <= nam);
if (ripe.length) notify('chin', 'chin|' + slot, 'Linh dược đã chín', (/^Động phủ/i.test(v.tenMoi || placeName(ctx, slot)) ? '' : 'Động phủ ') + (v.tenMoi || placeName(ctx, slot)) + ': ' + [...new Set(ripe.map((cr) => itemName(ctx, cr.item)))].join(', ') + ' · về thu kẻo lỡ', { slot, open: ['tl', 'dp'] }); }
if (!missing('dibao').length) for (const r of buildRelics(ctx)) { if (r.have) continue;
for (const p of r.places) { if (!p.known && (!CFG.heLo || p.st === 'khoa')) continue; const where = placeName(ctx, p.slot); const k = 'rel|' + p.enc; const o = { slot: p.slot, open: ['tim', 'db'] };
if (p.st === 'dang_mo') notify('dibao', k, 'Dị bảo ' + r.ten + ' đang mở', where + (p.until ? ' · ' + conNua(p.until, nam, 'đóng') : ''), Object.assign(o, { het: p.until || null, st: 'mo' }));
else if (p.st === 'cho_san') notify('dibao', k, 'Dị bảo ' + r.ten + ' đang chờ sẵn', where + ': tới là gặp', Object.assign(o, { st: 'san' }));
else if (p.st === 'chac') notify('dibao', k, r.ten + ': ghé là chắc chắn có', where, Object.assign(o, { st: 'chac' }));
else if (p.st === 'dem' && p.when - nam <= 3) notify('dibao', k, r.ten + ' sắp chắc chắn có', where + ' · ' + conNua(p.when, nam), Object.assign(o, { lv: p.when - nam <= REMIND ? 'do' : 'vang', st: p.when - nam <= REMIND ? 'gan' : 'xa' })); } }
const max = safe(() => fn('character/character', 'thoNguyenToiDa')(nv), null);
if (max && max - nv.tuoi < max * 0.1) notify('tho', 'tho', 'Thọ chỉ còn ' + yrs(max - nv.tuoi), 'Dưới 10% thọ tối đa: ưu tiên đột phá (được cộng thọ) hoặc tìm đan tăng thọ.', { open: ['tl', 'mt'] });
if (Number(nv.thuongThe) >= 3) notify('tho', 'thuong', 'Đang trọng thương', 'Đánh hay đột phá lúc này rất dễ mất mạng: dưỡng thương hoặc dùng đan trị thương trước.', { open: ['tl', 'mt'] });
if (nv.natal && safe(() => fn('character/natal', 'isNatalDamaged')(nv), false)) notify('tho', 'natal_ton', 'Bản mệnh bị chấn tổn', 'Chiêu và văn của bản mệnh tạm tắt: Tĩnh dưỡng ở bảng Bản mệnh của game.', { open: ['tl', 'pb'] });
const tv = run.tongMon?.slot ? safe(() => G().tongMonView && G().tongMonView(), null) : null;
if (tv) { const lw = tv.law || {};
if (lw.guilt > 0 && lw.summonAt && lw.guilt >= lw.summonAt * 0.7) notify('tm', 'tm|toi', 'Tội trạng ' + lw.guilt + '/' + lw.summonAt, 'Đủ ' + lw.summonAt + ' thì Chấp pháp đường triệu về xét án. Tội phai dần theo năm, lập công để bù.', { open: ['th', 'tm'], st: String(lw.guilt >= lw.summonAt) });
const du = lw.duty; if (du && du.yearsLeft !== undefined && du.yearsLeft < 1 && (du.done ?? 0) < (du.need ?? 1)) notify('tm', 'tm|viec|' + (du.kind || du.name), 'Việc tông giao sắp hết hạn', (du.name || du.kind) + ' ' + (du.done ?? 0) + '/' + (du.need ?? '?') + ' · còn ' + yrs(du.yearsLeft), { open: ['th', 'tm'], het: nam + du.yearsLeft });
if (tv.bacKe && Array.isArray(tv.thieu) && !tv.thieu.length) notify('tu', 'tm|len|' + tv.bacKe, 'Đủ điều kiện lên ' + tv.bacKe, tv.ten + ': về tông môn xin thăng bậc.', { open: ['th', 'tm'], slot: run.tongMon.slot }); }
const R0 = C('kernel/realms'); const need = safe(() => R0.tuViCan(nv.canhGioi, nv.tieuCanhGioi), null);
if (need && nv.tuVi >= need && nv.tieuCanhGioi >= (R0.TIEU_MAX ?? 3) && R0.CANH_GIOI?.[nv.canhGioi + 1]) notify('tu', 'dp|' + nv.canhGioi, 'Đủ tu vi đột phá lên ' + R0.CANH_GIOI[nv.canhGioi + 1].ten, 'Xem Dự đoán đột phá ở Mục tiêu trước khi xung kích. Nên lưu tiến trình trước.', { open: ['tl', 'mt'] });
safe(() => nuoiChecks(ctx));
safe(() => { const GT = C('progress/grand_tournament'); const bang = nv.canhGioi; if (!(GT.GRAND_REALMS || []).includes(bang)) return;
const ten = realmName(bang, 0).replace(/ Sơ kỳ$/, ''); const dang = GT.openTerm(ctx, bang); const host = GT.openHost(ctx, bang);
if (dang !== undefined && host) notify('hen', 'gt|' + bang + '|' + dang, 'Đại hội tỉ thí bảng ' + ten + ' đang mở', 'Ở ' + placeName(ctx, host) + '. Tới nơi để dự (mỗi kỳ dự 1 lần).', { slot: host });
else { const k = GT.grandTermIndex(ctx, bang) + 1; const y = GT.grandTermStart(ctx, bang, k); if (typeof y === 'number' && y > nam && y - nam <= 1) notify('hen', 'gt|' + bang + '|' + k, 'Đại hội tỉ thí bảng ' + ten + ' sắp mở', 'Còn ' + yrs(y - nam) + ' nữa (năm ' + Math.floor(y) + ').', { het: y + 0.5 }); } });
safe(() => { const tdm = new Map(); for (const e of run.theGioi?.dangDien || []) if (e.id === 'world.tong_mon_tuyen_do') tdm.set(e.slot, e);
for (const [k, v] of Object.entries(CFG.quanTam || {})) { if (v.kind === 'tm') { const e = run.tongMon?.slot ? null : tdm.get(v.slot);  if (e) notify('hen', 'qt|' + k + '|' + Math.floor(e.tuNam), '⭐ ' + v.ten + ' đang tuyển đồ', 'Tới năm ' + Math.floor(e.denNam) + ' (còn ' + yrs(e.denNam - nam) + ').', { slot: v.slot, het: e.denNam }); }
else if (v.nam && v.nam - nam <= 1 && v.nam + 0.5 > nam) notify('hen', 'qt|' + k, '⭐ ' + v.ten + (v.nam > nam ? ' sắp tới' : ' đang diễn'), v.nam > nam ? 'Còn ' + yrs(v.nam - nam) + ' nữa (năm ' + Math.floor(v.nam) + ').' : '', { slot: v.slot || null, het: v.nam + 0.5 }); } });
safe(() => { const a0 = C('character/meridianLoadout').activeLoadout(nv); const dangBQ = run.active?.waiting?.kind === 'be_quan';
if (a0 !== 1) { if (CFG.bqDung) { CFG.bqDung = false; saveCfg(); } return; }
if (CFG.bqDung && !dangBQ && nam > (CFG.bqNam || 0) + 0.01) notify('bq', 'bq|xuat', 'Đã xuất quan, đang mang bộ bế quan', 'Đổi về Bộ 1 · Chiến đấu trước khi đi săn, đánh nhau.', { open: ['tl', 'km'] }); });
} finally { notiSweep(nam); NOTI_LIVE = null; }
if (CFG.watch.length && (AUC.sig !== watchSig() || Math.abs(AUC.at - nam) >= 2) && !runChecks.quet) { runChecks.quet = true; scanAuctions(null).then(() => { cdChay('kiem', runChecks); cdChay('map', redrawMap); }).finally(() => { runChecks.quet = false; }); }
cdChay('map', redrawMap);
}
function onPeople(kind, p) {
const run = runNow(); if (!run || !p) return;
const ids = [p.npc, p.a, p.b, p.winner, p.loser].filter(Boolean);
for (const id of ids) {
const n = run.npc?.[id]; if (!n || n.chuaGap || !n.danhPhan) continue;
const lab = (DANH_PHAN.find((d) => d[0] === n.danhPhan) || [0, n.danhPhan])[1];
const m = kind === 'up' ? lab + ' ' + n.ten + ' đột phá lên ' + realmName(p.realm ?? n.canhGioi, 0).replace(/ Sơ kỳ$/, '') :
kind === 'die' ? lab + ' ' + n.ten + ' đã qua đời' + (n.killedBy === 'nguoi_choi' ? ' (do bạn ra tay)' : n.killedBy && run.npc?.[n.killedBy] ? ' · bị ' + run.npc[n.killedBy].ten + ' giết' : '') : kind === 'bond' ? lab + ' ' + n.ten + ' vừa kết ' + ({ friend: 'bằng hữu', foe: 'thù', consort: 'đạo lữ' }[p.kind] || p.kind) :
lab + ' ' + n.ten + ' giao thủ';
const me = safe(() => run.nhanVat.canhGioi, 0); const realm = p.realm ?? n.canhGioi;
const THAN = ['dao_lu', 'su_phu', 'con', 'chau', 'tri_ky', 'ket_nghia', 'bang_huu', 'de_tu'];
if (THAN.includes(n.danhPhan) && (kind === 'die' || (kind === 'bond' && p.kind === 'foe' && (n.danhPhan === 'dao_lu' || n.danhPhan === 'su_phu')))) { const k0 = kind === 'die' && n.killedBy && n.killedBy !== 'nguoi_choi' ? n.killedBy : null; const kn = k0 && run.npc?.[k0];
notify('dl', 'dl|' + id + '|' + kind, m, kind === 'die' ? 'Năm ' + Math.floor(run.nam) + (kn && kn.song !== false ? '. Kẻ giết: ' + kn.ten + ' · ' + realmName(kn.canhGioi, kn.tieuCanhGioi) + '. Xem ở Quan hệ → Kẻ địch.' : '') : '', { open: ['th', 'nm'] }); }
else if (kind === 'up' && BAD.has(n.danhPhan) && realm > me) notify('thu', 'thu|' + id + '|' + realm, m, 'Giờ cao hơn cảnh giới của bạn: tránh chạm mặt, xem vị trí ở Quan hệ.', { open: ['th', 'nm'] });
else notify('nq', 'nq|' + id + '|' + kind + '|' + (realm ?? '') + '|' + (p.kind || ''), m, '');
break;
}
}
let LAYER = null;
const COL = { hen: 0x4a6f8a, canh: 0xc9a032, dibao: 0x6a1b7a, thu: 0xc4472c };
function redrawMap() {
if (!LAYER || !TT.pixi) return; const ctx = ctxNow();
for (const c of LAYER.removeChildren()) safe(() => c.destroy());
if (!ctx) return;
const G = new TT.pixi.Graphics(); const v8 = typeof G.circle === 'function' && typeof G.stroke === 'function';
const daMo = fn('world/suong', 'slotDaMo');
const ring = (slot, color, r) => {
const s = safe(() => ctx.world.slot(slot), null); if (!s) return;
if (!CFG.sangMap && daMo && !safe(() => daMo(ctx, slot), true)) return;
if (v8) { G.circle(s.x, s.y, r).stroke({ width: 1.6, color, alpha: 0.95 }); G.circle(s.x, s.y, r * 0.35).fill({ color, alpha: 0.9 }); }
else { G.lineStyle(1.6, color, 0.95); G.drawCircle(s.x, s.y, r); G.beginFill(color, 0.9); G.drawCircle(s.x, s.y, r * 0.35); G.endFill(); }
};
if (CFG.map.hen) for (const e of buildHen(ctx).slice(0, 60)) if (e.slot && (e.biet || CFG.heLo)) ring(e.slot, COL.hen, 6);
if (CFG.map.canh) { for (const h of auctionHits(ctx).slice(0, 40)) ring(h.slot, COL.canh, 9); for (const h of nodeHits(ctx)) ring(h.slot, COL.canh, 9); }
if (CFG.map.dibao && !missing('dibao').length) for (const r of buildRelics(ctx)) if (!r.have) for (const p of r.places) if (p.known || CFG.heLo) ring(p.slot, COL.dibao, 8);
if (CFG.map.thu) for (const [id, n] of Object.entries(ctx.run.npc || {})) if (n && !n.chuaGap && n.song !== false && n.danhPhan === 'ke_thu') { const s = relInfo(id)?.place?.slot; if (s) ring(s, COL.thu, 7); }
LAYER.addChild(G); safe(() => TT.map.requestRender());
}
let CSS_DONE = false;
const ensureCss = () => {
if (CSS_DONE || !document.head) return; CSS_DONE = true;
const st = document.createElement('style'); st.id = ID + '_css';
st.textContent = '.htt-root input:not([type=checkbox]):not([type=radio]),.htt-root textarea,.htt-root select,.htt-win input:not([type=checkbox]):not([type=radio]),.htt-win textarea,.htt-win select{font-size:max(16px,1em)!important}.htt-nhe,.htt-nhe *{transition:none!important;animation:none!important;box-shadow:none!important;text-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}.htt-root button,.htt-root [role=button],.htt-win button{touch-action:manipulation}@media (pointer:coarse){[filter="url(#htt-ink)"]{filter:none!important}.htt-root svg{filter:none!important}}.htt-root,.htt-root *{box-sizing:border-box}.htt-root{overflow-x:clip;width:100%;max-width:100%}'
+ '.htt-root div,.htt-root span,.htt-root label{min-width:0}.htt-root select,.htt-root input:not([type=checkbox]):not([type=radio]){width:100%;max-width:100%;min-width:0}.htt-root label select{width:auto;flex:0 0 auto}.htt-root input[type=checkbox]{width:18px;height:18px;flex:0 0 auto;margin:0}'
+ '.htt-list{display:grid;grid-template-columns:minmax(0,1fr);gap:5px}.htt-root button{max-width:100%}'
+ '.htt-ic{flex:0 0 auto;display:inline-flex;align-items:center}.htt-ic img{max-width:100%;max-height:100%}'
+ '.htt-win,.htt-root,.htt-root button,.htt-root input,.htt-root select,.htt-root textarea,.htt-tip{font-family:"Noto Serif","Noto Serif SC",Cambria,"Times New Roman",serif}'
+ '.htt-root .hud-cau-hinh-hang{margin:5px 0}.htt-root .hud-cau-hinh-hang>span{white-space:normal;flex:1 1 9em;min-width:0;line-height:1.4;color:var(--muc);font-size:calc(13px * var(--co-chu,1))}.htt-root .hud-cau-hinh-chon{max-width:100%}.htt-root .hud-cau-hinh-nhom>.hud-cau-hinh-chon{justify-content:flex-start;margin-left:0}.htt-root .hud-cau-hinh-chon button{min-height:30px;padding:3px 10px;font-family:inherit;font-size:calc(13px * var(--co-chu,1));line-height:1.3;border-radius:0;-webkit-appearance:none;appearance:none;touch-action:manipulation;transition:background-color .12s,color .12s}.htt-root .hud-cau-hinh-chon button:not(.dang-chon):hover{border-color:var(--chu-do);color:var(--chu-do)}.htt-root .htt-nhom-t{font-weight:700;color:var(--chu-do,#7a1f1a);letter-spacing:.05em;font-size:calc(13.5px * var(--co-chu,1));margin:6px 0 0;padding-top:6px;background:linear-gradient(90deg,transparent,var(--vien-muc) 15%,var(--vien-muc) 85%,transparent) top / 100% 1px no-repeat}.htt-root .hud-cau-hinh-nhom:first-child>.htt-nhom-t{background:none;padding-top:0}.htt-root button.htt-i{display:inline-grid;place-items:center;width:19px;height:19px;padding:0;margin:0 0 0 2px;vertical-align:1px;font:italic 700 11px/1 "Noto Serif",Georgia,serif;color:var(--chu-do,#7a1f1a);background:transparent;border:1px solid var(--chu-do,#7a1f1a);border-radius:50%;cursor:pointer;min-height:0}.htt-root button.nut-phu,.htt-root button.nut-nho{font-family:inherit;color:var(--muc);background:#ffffff59;border:1px solid var(--vien-muc);border-radius:0;-webkit-appearance:none;appearance:none}.htt-root button.nut-phu:hover,.htt-root button.nut-nho:hover{border-color:var(--chu-do);color:var(--chu-do)}.htt-root button.nut-chinh{font-family:inherit;font-weight:700;letter-spacing:.04em;color:var(--giay,#f0e9d6);background:var(--chu-do,#7a1f1a);border:1px solid var(--chu-do,#7a1f1a);border-radius:0;box-shadow:inset 0 0 0 2px var(--chu-do,#7a1f1a),inset 0 0 0 3px #f0e9d6cc;-webkit-appearance:none;appearance:none}.htt-root button:disabled{opacity:.5;cursor:default}.htt-root select{-webkit-appearance:none;appearance:none;font-family:inherit;color:var(--muc);background:#ffffff59 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 10 6%27%3E%3Cpath d=%27M1 1l4 4 4-4%27 fill=%27none%27 stroke=%27%232b2b2b%27 stroke-width=%271.4%27/%3E%3C/svg%3E") no-repeat right 7px center/10px 6px;border:1px solid var(--vien-muc);border-radius:0!important;padding-right:24px!important;min-height:32px}.htt-root .hud-cau-hinh-hang select{width:auto!important;flex:0 1 auto;max-width:100%}.htt-root input.htt-so{width:80px!important;flex:0 0 auto;padding:4px 6px;font-size:16px;font-family:inherit;text-align:center;color:var(--muc);background:#ffffff80;border:1px solid var(--vien-muc);border-radius:0;margin-left:auto}.htt-root input[type=checkbox]{accent-color:var(--chu-do,#7a1f1a)}.htt-win .hud-cau-hinh-hang{margin:5px 0}.htt-win .hud-cau-hinh-hang>span{white-space:normal;flex:1 1 9em;min-width:0;line-height:1.4;color:var(--muc);font-size:calc(13px * var(--co-chu,1))}.htt-win .hud-cau-hinh-chon{max-width:100%}.htt-win .hud-cau-hinh-chon button{min-height:30px;padding:3px 10px;font-family:inherit;font-size:calc(13px * var(--co-chu,1));line-height:1.3;border-radius:0;-webkit-appearance:none;appearance:none;touch-action:manipulation;transition:background-color .12s,color .12s}.htt-win .hud-cau-hinh-chon button:not(.dang-chon):hover{border-color:var(--chu-do);color:var(--chu-do)}.htt-win .htt-nhom-t{font-weight:700;color:var(--chu-do,#7a1f1a);letter-spacing:.05em;font-size:calc(13.5px * var(--co-chu,1));margin:6px 0 0;padding-top:6px;background:linear-gradient(90deg,transparent,var(--vien-muc) 15%,var(--vien-muc) 85%,transparent) top / 100% 1px no-repeat}.htt-win .hud-cau-hinh-nhom:first-child>.htt-nhom-t{background:none;padding-top:0}.htt-win button.htt-i{display:inline-grid;place-items:center;width:19px;height:19px;padding:0;margin:0 0 0 2px;vertical-align:1px;font:italic 700 11px/1 "Noto Serif",Georgia,serif;color:var(--chu-do,#7a1f1a);background:transparent;border:1px solid var(--chu-do,#7a1f1a);border-radius:50%;cursor:pointer;min-height:0}.htt-win button.nut-phu,.htt-win button.nut-nho{font-family:inherit;color:var(--muc);background:#ffffff59;border:1px solid var(--vien-muc);border-radius:0;-webkit-appearance:none;appearance:none}.htt-win button.nut-phu:hover,.htt-win button.nut-nho:hover{border-color:var(--chu-do);color:var(--chu-do)}.htt-win button.nut-chinh{font-family:inherit;font-weight:700;letter-spacing:.04em;color:var(--giay,#f0e9d6);background:var(--chu-do,#7a1f1a);border:1px solid var(--chu-do,#7a1f1a);border-radius:0;box-shadow:inset 0 0 0 2px var(--chu-do,#7a1f1a),inset 0 0 0 3px #f0e9d6cc;-webkit-appearance:none;appearance:none}.htt-win button:disabled{opacity:.5;cursor:default}.htt-win select{-webkit-appearance:none;appearance:none;font-family:inherit;color:var(--muc);background:#ffffff59 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 10 6%27%3E%3Cpath d=%27M1 1l4 4 4-4%27 fill=%27none%27 stroke=%27%232b2b2b%27 stroke-width=%271.4%27/%3E%3C/svg%3E") no-repeat right 7px center/10px 6px;border:1px solid var(--vien-muc);border-radius:0!important;padding-right:24px!important;min-height:32px}.htt-win .hud-cau-hinh-hang select{width:auto!important;flex:0 1 auto;max-width:100%}.htt-win input.htt-so{width:80px!important;flex:0 0 auto;padding:4px 6px;font-size:16px;font-family:inherit;text-align:center;color:var(--muc);background:#ffffff80;border:1px solid var(--vien-muc);border-radius:0;margin-left:auto}.htt-win input[type=checkbox]{accent-color:var(--chu-do,#7a1f1a)}'
+ '.htt-root svg.htt-ii,.htt-win svg.htt-ii{width:1.2em;height:1.2em;vertical-align:-.25em;flex:0 0 auto;display:inline-block}.htt-root .htt-dot{display:inline-block;width:.72em;height:.72em;border-radius:50%;vertical-align:.02em;box-shadow:0 0 0 1.2px #2b2b2b55;margin-right:.15em}.htt-root .nut-chinh svg.htt-ii,.htt-root .dang-chon svg.htt-ii{--htt-muc:var(--giay,#f0e9d6);--htt-son:var(--giay,#f0e9d6)}.htt-root .htt-next{border:1.5px solid var(--chu-do,#7a1f1a);background:#7a1f1a0d;padding:7px 9px;display:flex;gap:8px;align-items:center}.htt-root .htt-luu{font-style:italic;color:var(--muc-nhat,#6b6558)}.htt-root .htt-ic{cursor:pointer}'
+ '.htt-win:before,.htt-win:after{content:"";position:absolute;width:13px;height:13px;border:2px solid var(--chu-do,#7a1f1a);pointer-events:none;z-index:6}.htt-win:before{left:3px;top:3px;border-right:0;border-bottom:0}.htt-win:after{right:3px;bottom:3px;border-left:0;border-top:0}'
+ '.htt-body{scrollbar-gutter:stable}.htt-card{content-visibility:auto;contain-intrinsic-size:auto 76px}.htt-thoang .htt-card{padding:10px 11px!important}.htt-thoang button{min-height:38px}.htt-thoang{row-gap:10px!important}'
+ '@keyframes htt-lac{0%,100%{transform:rotate(0)}15%{transform:rotate(-16deg) scale(1.15)}35%{transform:rotate(13deg) scale(1.15)}55%{transform:rotate(-9deg)}75%{transform:rotate(5deg)}}.htt-lac{animation:htt-lac .75s ease-in-out 2}'
+ '.htt-pc2 .htt-list2{grid-template-columns:repeat(2,minmax(0,1fr))!important}.htt-hep .htt-nl{display:none}.htt-hep .htt-nav button{min-height:42px!important}.htt-root div::-webkit-scrollbar{height:0}.htt-root button:focus-visible,.htt-nav button:focus-visible{outline:2px solid var(--chu-do,#7a1f1a);outline-offset:1px}.htt-nav button{-webkit-user-select:none;user-select:none}'
+ '.htt-win ::-webkit-scrollbar{width:6px}.htt-win ::-webkit-scrollbar-thumb{background:rgba(43,43,43,.3);border-radius:3px}.htt-root button{transition:background-color .12s}.htt-root button:active{transform:translateY(1px)}'
+ '@media (hover:hover) and (pointer:fine){.htt-root [data-cuon]{flex-wrap:wrap!important;overflow-x:visible!important;white-space:normal!important}.htt-root div::-webkit-scrollbar{height:7px}.htt-root div::-webkit-scrollbar-thumb{background:rgba(43,43,43,.32);border-radius:4px}.htt-hl-gat{cursor:pointer}.htt-root [data-cuon] button.nut-phu:hover{background:#7a1f1a1a}}';
document.head.append(st);
safe(() => { if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return; document.addEventListener('wheel', (e) => { if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; let n = e.target; if (!n || !n.closest || !n.closest('.htt-win,.htt-root')) return;
for (let i = 0; n && i < 8 && !(n.classList && n.classList.contains('htt-body')); i++, n = n.parentElement) { if (n.scrollWidth > n.clientWidth + 2) { const ox = getComputedStyle(n).overflowX; if (ox === 'auto' || ox === 'scroll') { const d = e.deltaY * (e.deltaMode === 1 ? 16 : 1); const max = n.scrollWidth - n.clientWidth; if ((d > 0 && n.scrollLeft < max - 1) || (d < 0 && n.scrollLeft > 0)) { n.scrollLeft += d; e.preventDefault(); } return; } } } }, { passive: false }); });
};
const el = (tag, css, text) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text !== undefined) e.textContent = text; return e; };
const F = (px) => 'font-size:calc(' + px + 'px * var(--co-chu,1))';
const S = { h: 'font-weight:700;color:var(--muc);' + F(15), sub: 'color:var(--muc-nhat);' + F(12), txt: 'color:var(--muc);' + F(13) + ';line-height:1.45',
card: 'border:1px solid var(--vien-hud);border-radius:6px;padding:7px 8px;background:var(--nen-hud);display:grid;gap:3px;min-width:0' };
const MUC = { xanh: '#3d8a4a', vang: '#c9a032', do: '#c4472c', tim: '#6a1b7a', lam: '#4a6f8a' };
const MUC_CHU = { xanh: 'Ổn', vang: 'Nên để ý', do: 'Cần làm', tim: 'Nguy cấp' };
const btn = (text, onClick, cls) => { const b = el('button', 'padding:6px 8px;cursor:pointer;white-space:nowrap;flex:0 0 auto;touch-action:manipulation;' + F(13), text); b.type = 'button'; b.className = cls || 'nut-phu'; b.onclick = (ev) => { ev.stopPropagation(); safe(onClick); }; return b; };
const iTip = (text) => { const b = el('button', null, 'i'); b.type = 'button'; b.className = 'htt-i'; b.setAttribute('aria-label', 'Giải thích'); b.onclick = (e) => { e.stopPropagation(); showTip(b, text); };
hoverMo(b, () => showTip(b, text)); return b; };
const chonNut = (opts, isOn, onPick) => { const w = el('div'); w.className = 'hud-cau-hinh-chon';
const paint = () => { for (const b of w.children) { const on = !!safe(() => isOn(b._v), false); b.classList.toggle('dang-chon', on); b.setAttribute('aria-pressed', String(on)); } };
for (const [v, l, css] of opts) { const b = el('button', css || null, l); b.type = 'button'; b._v = v; b.onclick = (e) => { e.stopPropagation(); safe(() => onPick(v)); paint(); }; w.append(b); }
paint(); w._paint = paint; return w; };
const hang = (label, tip, ctrl) => { const r = el('div'); r.className = 'hud-cau-hinh-hang'; const t = el('span'); t.append(document.createTextNode(label)); if (tip) t.append(document.createTextNode(' '), iTip(tip)); r.append(t); if (ctrl) r.append(ctrl); return r; };
const nhomT = (title) => { const t = el('div', null, title); t.className = 'htt-nhom-t'; return t; };
const nhom = (title, ...kids) => { const g = el('div'); g.className = 'hud-cau-hinh-nhom'; if (title) g.append(nhomT(title)); g.append(...kids.filter(Boolean)); return g; };
const batTat = (label, get, set, tip, after) => { const b = el('button', ''); b.type = 'button'; b.className = 'nut-phu htt-gat';
const ve = () => { const on = !!get(); b.textContent = on ? '● Bật' : '○ Tắt'; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.style.cssText = 'flex:0 0 auto;min-width:66px;min-height:30px;padding:2px 10px;border-radius:15px;font-weight:700;cursor:pointer;touch-action:manipulation;' + F(12.5) + (on ? ';background:var(--chu-do,#7a1f1a);color:var(--giay,#f0e9d6);border:1px solid var(--chu-do,#7a1f1a)' : ';background:transparent;color:var(--muc);border:1px solid var(--vien-muc)'); };
b.onclick = () => { set(!get()); saveCfg(); act('đổi: ' + label.slice(0, 30)); ve(); if (after) safe(after); }; ve(); return hang(label, tip, b); };
const soO = (get, set, min, max, step) => { const i = el('input'); i.type = 'number'; i.className = 'htt-so'; i.min = min; i.max = max; if (step) i.step = step; i.value = get(); i.inputMode = 'decimal';
i.onchange = () => { const v = Math.max(min, Math.min(max, Number(i.value) || min)); i.value = v; set(v); saveCfg(); }; return i; };
const giaiThich = (text) => { const d = el('div', S.sub + ';display:flex;align-items:center;gap:4px'); d.append(iTip(text), document.createTextNode(' Giải thích')); return d; };
const row = (...kids) => { const r = el('div', 'display:flex;gap:6px;flex-wrap:wrap;align-items:center'); r.append(...kids.filter(Boolean)); return r; };
const card = (title, text, muc, act, ic, tip) => {
const c = el('div', S.card + ';overflow-wrap:anywhere' + (muc ? ';border-left:4px solid ' + MUC[muc] : '') + (muc === 'tim' ? ';background:rgba(106,27,122,.08)' : '')); c.className = 'htt-card';
if (tip) c.setAttribute('data-tip', tip);
const head = el('div', 'display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start'); const body = el('div', 'flex:1 1 9em;min-width:9em;display:grid;gap:2px');
if (title) body.append(el('div', 'font-weight:700;color:var(--muc);' + F(13), title)); if (text) body.append(el('div', S.txt + ';white-space:pre-line', text));
if (ic) head.append(ic); head.append(body); if (act) { if (act.style) act.style.marginLeft = 'auto'; head.append(act); } c.append(head); return c;
};
const line = (text, act, color) => { const r = el('div', 'display:flex;gap:6px;align-items:flex-start'); r.append(el('span', S.txt + ';flex:1 1 auto;min-width:0' + (color ? ';color:' + color : ''), text)); if (act) r.append(act); return r; };
const icon = (id, size) => { if (!id) return null; const w = el('span', 'width:' + size + 'px;height:' + size + 'px'); w.className = 'htt-ic';
const k = safe(() => TT.ui.kit.itemIcon({ id, size }), null); if (!(k instanceof Node)) return null; w.append(k); w.style.cursor = 'pointer';
hoverMo(w, () => showTip(w, itemTipNode(id)));
w.onclick = (e) => { e.stopPropagation(); showTip(w, itemTipNode(id)); };
setTimeout(() => safe(() => { const im = w.querySelector('img'); const hong = () => { if (w.querySelector('.htt-chu')) return; const n = String(itemName(ctxNow() || { content: TT.game.env.content }, id) || '?').trim(); const f = el('span', 'display:grid;place-items:center;width:100%;height:100%;border-radius:5px;background:var(--nen-hud,#efe6d2);border:1px solid var(--vien-hud,#cbbd9f);color:var(--chu-do,#7a1f1a);font-weight:700;font-size:' + Math.round(size * 0.45) + 'px', n.charAt(0).toUpperCase()); f.className = 'htt-chu'; if (im) im.style.display = 'none'; w.append(f); };
if (im) { if (im.complete && !im.naturalWidth) hong(); else im.addEventListener('error', hong, { once: true }); } }), 50);
return w; };
const vienSang = (keys) => { const ks = keys.filter(Boolean).map((k) => norm(k)); if (!ks.length) return false;
for (const e of document.querySelectorAll('button,[role=tab],[title],a,li,b,span')) { if (e.closest('.htt-win,.htt-tip') || !e.offsetParent) continue;
const t = norm((e.getAttribute('title') || '') + ' ' + (e.textContent || '').slice(0, 80)); if (!ks.some((k) => t.includes(k))) continue;
const o = e.closest('button,[role=tab],li') || e; o.scrollIntoView({ block: 'center', behavior: 'smooth' });
const cu = [o.style.outline, o.style.boxShadow]; o.style.outline = '3px solid #e0a020'; o.style.boxShadow = '0 0 0 6px rgba(224,160,32,.35),0 0 18px rgba(224,160,32,.8)';
setTimeout(() => { o.style.outline = cu[0]; o.style.boxShadow = cu[1]; }, 4200); return true; }
return false; };
const lamNut = (label, panel, keys) => btn('▶ ' + label, () => { act('làm: ' + panel); WIN.close(); safe(() => TT.ui.gamePanel(panel));
let n = 0; const thu = () => { if (safe(() => vienSang(keys), false) || ++n > 10) return; setTimeout(thu, 250); }; setTimeout(thu, 300); }, 'nut-chinh');
const goiY = (key, node, nut) => { const bo = !!(CFG.boGoiY || {})[key]; if (bo) { node.style.opacity = '.55'; node.style.borderLeftColor = 'transparent'; }
const b2 = btn(bo ? '↺ Hiện lại' : 'Bỏ qua', () => { CFG.boGoiY = Object.assign({}, CFG.boGoiY); if (bo) delete CFG.boGoiY[key]; else CFG.boGoiY[key] = 1; saveCfg(); act('gợi ý ' + key); rebuildAll(); }, 'nut-nho');
const r = row(bo ? null : nut, b2); r.style.justifyContent = 'flex-end'; node.append(r); return node; };
const itemTipNode = (id) => { const k = safe(() => TT.ui.kit.itemCard({ id }), null); if (!(k instanceof Node)) return itemInfo(id);
const w = el('div', 'display:grid;gap:4px;white-space:normal'); w.append(k); const cx = ctxNow();
if (cx) { const kinds = [...new Set((srcMap(cx).get(id) || []).map((x) => SOURCE_LABEL[x.kind] || x.kind))]; w.append(el('div', S.sub, (kinds.length ? 'Nguồn: ' + kinds.join(', ') + ' · ' : '') + 'Đang có: ' + ((cx.run.nhanVat.tuiDo || {})[id] || 0))); }
return w; };
const itemInfo = (id) => safe(() => { const cx = ctxNow() || { content: TT.game.env.content }; const it = cx.content.items.get(id); if (!it) return id;
const kinds = cx.run ? [...new Set((srcMap(cx).get(id) || []).map((x) => SOURCE_LABEL[x.kind] || x.kind))] : [];
return [it.ten, [PHAM[it.pham_cap] ? PHAM[it.pham_cap] + ' phẩm' : '', loaiName(it.loai), it.canh_gioi !== undefined ? 'dùng từ ' + realmName(it.canh_gioi, 0).replace(/ Sơ kỳ$/, '') : ''].filter(Boolean).join(' · '),
it.mo_ta || '', it.gia ? 'Giá gốc ~' + num(it.gia) + ' linh thạch' : '', kinds.length ? 'Nguồn: ' + kinds.join(', ') : '', cx.run ? 'Đang có: ' + ((cx.run.nhanVat.tuiDo || {})[id] || 0) : ''].filter(Boolean).join('\n'); }, id);
const input = (ph, val) => { const i = el('input', 'padding:8px 10px;width:100%;box-sizing:border-box;font-size:16px;border:1px solid var(--vien-muc);border-radius:6px;background:var(--giay,#fff);color:var(--muc)'); i.placeholder = ph; i.value = val || ''; i.autocomplete = 'off'; i.setAttribute('enterkeyhint', 'search');
const X = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"><circle cx="11" cy="11" r="10" fill="#8a7e6b"/><path d="M7 7l8 8M15 7l-8 8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>') + '")';
const ve = () => { const co = !!i.value; i.style.backgroundImage = co ? X : 'none'; i.style.backgroundRepeat = 'no-repeat'; i.style.backgroundPosition = 'right 9px center'; i.style.paddingRight = co ? '40px' : '10px'; };
i.addEventListener('input', ve); ve();
i.addEventListener('pointerdown', (e) => { if (!i.value || e.offsetX < i.clientWidth - 40) return; e.preventDefault(); i.value = ''; ve(); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); i.focus(); act('xóa ô tìm'); });
return i; };
const HELP = {
tq: 'Chỉ số của nhân vật mà thanh trên cùng của game không hiện: thiên phú, 7 chỉ số, chỉ số ẩn (tu luyện, đột phá, kháng tâm ma, hộ thể…). Số lấy thẳng từ hàm tính của game.',
bk: 'Việc nên làm ngay, tính theo đúng tình trạng nhân vật: tỉ lệ đột phá, tâm ma, linh thạch nên tiêu vào đâu. Có thêm nguyên tắc cho người mới và tra thuật ngữ.',
lich: 'Mọi hẹn và thế cục trong thiên hạ: bí cảnh, đấu giá, cơ duyên sắp tắt, việc nhận, thế cục gần bạn. Chạm Đi tới để đi ngay.',
do: 'Gõ tên món ở ô tìm, chạm ☆ để canh. Mod tính trước đấu giá 20 năm tới (đúng cách game tạo danh mục) và báo khi quái hay sự kiện mang món xuất hiện.',
dh: 'Dò hỏi là dịch vụ của tiệm (phường thị, Vạn Bảo, trà trang…). Ở trong tiệm: gõ tên để hỏi nhanh. Ở ngoài: mod chỉ tiệm gần nhất hỏi được thứ bạn cần, và tra địa danh, sự kiện.',
dibao: 'Đủ 30 dị bảo. Chưa có xếp trước. Mỗi nơi dị bảo đếm từ lần đầu bạn ghé; đủ 300 năm chờ (tính cả hồi) là chắc chắn có. Đã có dị bảo thì game không cho đánh lại boss đó, nhưng boss vẫn có thể rơi dị bảo bạn chưa có ở kiếp này. Tô xanh = đủ điều kiện.',
nm: 'Mọi người có quan hệ với bạn, kèm ảnh như trong game. Vị trí hiện tại lấy thẳng từ game đang chạy, dù ở xa đến đâu. Kẻ thù tô màu theo độ mạnh. Mod báo khi người quen đột phá, qua đời, kết thù hay kết đạo lữ.',
gt: 'Bật tắt từng tính năng (chạm vào dòng để đọc giải thích), cỡ khung, phím tắt, bảo vệ mắt, chuyển cài đặt, nhật ký lỗi, nguồn tham khảo, góp ý và ủng hộ.',
td: 'Tự săn yêu: mod tự đi tới vùng hoang dã hợp màu bạn chọn, lần theo dấu yêu thú và giao chiến, chỉ đánh khi game dự đoán thắng. Màu nào bạn không chọn thì tuyệt đối không đánh. Chọn lại tư chất: thử nhiều kiếp mới tới khi ra linh căn, thể chất bạn muốn.',
cc: 'Những điều cần lo ngay (thọ, thương thế, kẻ thù ở gần), việc sắp tới và tin mới. Nút Tu luyện có chấm đỏ khi có chuyện.',
ct: 'Đủ 349 phương chế tạo của game (luyện đan, chế phù, luyện bảo, trận pháp): cần nguyên liệu gì, trong túi có bao nhiêu, mua hay kiếm ở đâu, phí mỗi mẻ, ước tính lời lỗ theo giá gốc của game.',
};
let TIP = null; let TIP_SRC = null;
let xoaHL = () => {};
const hoverMo = (node, mo) => { let t = 0; node.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse') return; clearTimeout(t); t = setTimeout(() => safe(() => { if (TIP && TIP_SRC === node) return; mo(e); node._hovT = Date.now(); }), 120); });
node.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'mouse') return; clearTimeout(t); t = setTimeout(() => { if (TIP && TIP_SRC === node && !TIP.matches(':hover')) hideTip(); }, 60); }); };
const hideTip = () => { if (TIP) { TIP.remove(); TIP = null; TIP_SRC = null; } };
const showTip = (anchor, text) => {
if (!text) return; if (TIP && TIP_SRC === anchor) { if (Date.now() - (anchor._hovT || 0) < 2500) return; hideTip(); return; }
hideTip(); const r = anchor.getBoundingClientRect();
const box = el('div', 'position:fixed;z-index:2147482600;max-width:min(90vw,340px);padding:8px 10px;border-radius:6px;background:var(--giay,#f3ead6);'
+ 'border:1px solid var(--vien-muc,#6b5a45);box-shadow:0 4px 14px rgba(0,0,0,.3);color:var(--muc,#2a241d);line-height:1.45;white-space:pre-line;pointer-events:none;max-height:70vh;overflow:hidden;' + F(13), text instanceof Node ? null : text);
if (text instanceof Node) box.append(text);
box.className = 'htt-tip'; document.body.append(box); const bw = box.offsetWidth; const bh = box.offsetHeight;
box.style.left = Math.max(6, Math.min(window.innerWidth - bw - 6, r.left)) + 'px';
box.style.top = (r.bottom + bh + 8 < window.innerHeight ? r.bottom + 6 : Math.max(6, r.top - bh - 6)) + 'px';
TIP = box; TIP_SRC = anchor; act('xem giải thích');
};
let TIP_BOUND = false;
const bindTips = (root) => {
if (!TIP_BOUND) { TIP_BOUND = true;
document.addEventListener('pointerdown', (e) => { if (TIP && !TIP.contains(e.target) && !(TIP_SRC && TIP_SRC.contains(e.target))) hideTip(); }, true);
window.addEventListener('resize', hideTip); }
root.addEventListener('click', (e) => {
const t = e.target.closest && e.target.closest('[data-tip]'); if (!t || !root.contains(t)) return;
const inter = e.target.closest('button,a,input,select,textarea,label');
if (inter && inter !== t && t.contains(inter)) return;
showTip(t, t.getAttribute('data-tip'));
});
};
const helpBtn = (text) => { const w = el('span', 'flex:0 0 auto;display:inline-grid;place-items:center;min-width:28px;min-height:28px'); const b = iTip(text); b.style.width = '22px'; b.style.height = '22px'; w.append(b); return w; };
let SYNC_AT = null;
const hdr = (title, key, onRefresh) => { const box = el('div', 'display:grid;gap:2px'); const r = el('div', 'display:flex;gap:8px;align-items:center'); r.append(el('span', S.h + ';flex:1;min-width:0', title));
if (HELP[key]) r.append(helpBtn(HELP[key]));
box.append(r);
const run = runNow(); if (run) { const d = new Date(); const sub = el('div', S.sub, 'Đồng bộ với game: năm ' + Math.floor(run.nam) + ' · lúc ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + (CFG.tuDongBo ? ' · tự cập nhật' : ''));
sub.setAttribute('data-tip', 'Mod đọc thẳng dữ liệu kiếp đang chơi. Khi thời gian trôi, đi đường, xong sự kiện hay nạp file save, mod tự cập nhật (nếu bạn không đang gõ). Bấm ⟳ Làm mới để đồng bộ ngay.'); box.append(sub); SYNC_AT = Date.now(); }
return box; };
const STAT_TIP = {
can_cot: 'Căn cốt: tăng khí huyết tối đa và hệ số hồi phục trong trận. Nghề luyện bảo cũng dựa vào căn cốt.',
than_phap: 'Thân pháp: tăng tốc độ trong trận (cao hơn thì ra tay trước) và giúp đi đường nhanh hơn.',
than_thuc: 'Thần thức: nhìn xa hơn trên bản đồ (mở sương rộng hơn), dùng trong trận và nghề luyện đan, luyện bảo, trận pháp. Từ 40 trở lên, game hiện tỉ lệ ở một số lựa chọn.',
ngo_tinh: 'Ngộ tính: tăng tốc độ tu luyện, lĩnh ngộ món trên kinh mạch nhanh hơn; dùng cho luyện đan, trận pháp, điều tra.',
khi_van: 'Khí vận: tăng cơ may gặp chí bảo, cơ duyên.',
dao_tam: 'Đạo tâm: giúp chống tâm ma khi đột phá và làm tâm ma tăng chậm hơn.',
tam_ma: 'Tâm ma: càng cao càng dễ thất bại khi đột phá. Tăng khi làm việc ác. Kinh mạch không cộng được chỉ số này.',
};
const OPEN = lsGet('open', {});
let CAP = null;
const section = (key, title, build, defOpen, sub, ic) => {
if (CAP) { CAP.push({ key, title, build, sub }); const ph = el('div', 'display:none'); ph.dataset.htt = 'ph'; return ph; }
const wrap = el('div', S.card + ';padding:0;gap:0');
const head = el('button', 'display:flex;gap:8px;align-items:center;width:100%;padding:8px 10px;background:none;border:0;cursor:pointer;text-align:left;color:var(--muc);touch-action:manipulation');
const sign = el('span', 'flex:0 0 16px;display:grid;place-items:center;color:var(--muc-nhat);' + F(13));
const tbox = el('span', 'flex:1 1 auto;min-width:0;display:grid'); tbox.append(el('span', 'font-weight:700;' + F(13), title)); if (sub) tbox.append(el('span', S.sub, sub));
head.append(sign); if (ic) head.append(ic); head.append(tbox); head.type = 'button';
const body = el('div', 'display:grid;gap:5px;padding:0 8px 8px;min-width:0');
const isOpen = () => (key in OPEN ? OPEN[key] : !!defOpen);
const draw = () => { sign.textContent = isOpen() ? '▾' : '▸'; body.replaceChildren(); if (isOpen()) { body.style.display = 'grid'; try { build(body); } catch (e) { note(e); body.append(el('div', S.sub, 'Lỗi: ' + (e.message || e))); } } else body.style.display = 'none'; };
head.onclick = () => { OPEN[key] = !isOpen(); lsSet('open', OPEN); draw(); };
wrap.append(head, body); draw(); return wrap;
};
const kv = (pairs) => { const g = el('div', 'display:grid;grid-template-columns:auto 1fr;gap:3px 12px;' + F(13)); for (const [k, v, tip] of pairs) if (v !== null && v !== undefined && v !== '') { const a = el('span', 'color:var(--muc-nhat)' + (tip ? ';text-decoration:underline dotted;text-underline-offset:3px' : ''), k); const b = el('span', 'color:var(--muc);font-weight:600;text-align:right;min-width:0;overflow-wrap:anywhere', String(v)); if (tip) { a.setAttribute('data-tip', tip); b.setAttribute('data-tip', tip); } g.append(a, b); } return g; };
const num = (n, d) => (typeof n === 'number' && isFinite(n) ? n.toLocaleString('vi-VN', { maximumFractionDigits: d ?? 0 }) : null);
const PHAM = ['', 'Phàm', 'Hoàng', 'Huyền', 'Địa', 'Thiên', 'Tiên', 'Thần', 'Nghịch Thiên'];
const loaiName = (l) => safe(() => C('kernel/labels').TEN_LOAI_ITEM?.[l], null) || l || '';
const findItems = (ctx, q, max) => {
const nq = norm(q); if (nq.length < 2) return [];
const a = []; const b = [];
for (const it of ctx.content.items.values()) { const n = norm(it.ten); if (n.startsWith(nq)) a.push(it); else if (n.includes(nq) || it.id.includes(nq)) b.push(it); if (a.length >= max) break; }
return a.concat(b).slice(0, max);
};
const toggleWatch = (id, ten) => { const on = CFG.watch.includes(id); CFG.watch = on ? CFG.watch.filter((x) => x !== id) : [id].concat(CFG.watch).slice(0, 20); saveCfg(); AUC.sig = ''; toast(on ? 'Đã bỏ canh ' + ten + '.' : '🐾 Đang canh ' + ten + '.'); return !on; };
const ghimSlot = (ctx, slot, label) => { const nm = placeName(ctx, slot); const ty = travelY(ctx, slot); const lv = safe(() => regionLevel(ctx, slot), null);
WIN.close(); safe(() => TT.hud.setState((st) => ({ bayToi: { slot, n: ((st.bayToi && st.bayToi.n) || 0) + 1 }, guide: { slot, label: label || nm } })));
act('ghim ' + slot + (typeof ty === 'number' ? ' · ' + diMat(ty) : '') + (lv ? ' · ' + lv : '')); };
let DI_MAY = null;
function diMay() { const D = DI_MAY; if (!D) return; const ctx = ctxNow(); if (!ctx) return; const r = ctx.run; if (r.active || r.tran) { setTimeout(diMay, 2500); return; }
if (daMo(D.slot)) { DI_MAY = null; try { TT.game.travelTo(D.slot); } catch (e) { toast(String(e.message || e)); } return; }
let b = null; for (const s0 of r.daKhamPha) { if (s0 === r.viTri || !daMo(s0)) continue; const k = travelBetween(ctx, s0, D.slot); if (k === null) continue; if (!b || k < b.k) b = { s0, k }; }
if (!b || b.k >= D.d - 0.01 || ++D.n > 12) { DI_MAY = null; toast('Nơi đó còn phủ mây, chưa tìm được đường mở tới. Đi khám phá quanh đó trước.'); return; }
D.d = b.k; try { TT.game.travelTo(b.s0); } catch (e) { DI_MAY = null; toast(String(e.message || e)); return; } setTimeout(diMay, 1500); }
const goBtn = (ctx, slot) => (slot && CFG.diToi !== 'di' ? btn('📍 Đi tới', () => ghimSlot(ctx, slot), 'nut-nho') : slot && explored(ctx, slot) ? btn('📍 Đi tới', async () => {
const w = WIN.el; if (w) w.style.display = 'none';
const ok = await safe(() => TT.ui.confirm({ title: 'Đi tới ' + placeName(ctx, slot) + '?', text: 'Đường đi khoảng ' + yrs(travelY(ctx, slot) || 0) + '. Có thể gặp biến cố giữa đường.', ok: 'Đi' }), Promise.resolve(false));
if (ok) { WIN.close(); if (daMo(slot)) { try { TT.game.travelTo(slot); } catch (e) { toast(String(e.message || e)); } } else { DI_MAY = { slot, n: 0, d: 1e9 }; diMay(); } } else if (w && WIN.el === w) w.style.display = 'flex';
}, 'nut-nho') : null);
const TABS = [['tq', '🏠', 'Tổng quan'], ['bk', '🎯', 'Bí kíp'], ['td', '🗡', 'Tự động'], ['do', '🔎', 'Tìm đồ'], ['ct', '📜', 'Công thức'],
['lich', '🗓', 'Lịch'], ['dibao', '✨', 'Dị bảo'], ['dh', '🏪', 'Dò hỏi'], ['nm', '👥', 'Quan hệ'], ['uh', '🙏', 'Ủng hộ'], ['gt', '⚙', 'Cài đặt']];
const TAB_GI = { tq: 'home', bk: 'book-open', td: 'crosshair', do: 'search', ct: 'flask', lich: 'clock', dibao: 'gem', dh: 'store', nm: 'users', uh: 'heart', gt: 'gear' };
const SUBTAB = new Set(['tq', 'bk', 'td', 'do', 'lich', 'dh', 'nm', 'gt']);
const MAIN_LABEL = { bk: 'Mục tiêu', do: 'Canh đồ', gt: 'Chung' };
const LIMIT = 40;
const tabsOn = () => { const ok = new Set(TABS.map((t) => t[0])); let l = (Array.isArray(CFG.tabs) ? CFG.tabs : TABS.map((t) => t[0])).filter((k) => ok.has(k)); l = [...new Set(l)]; if (!l.includes('gt')) l.push('gt'); return l; };
const tabLabel = (k) => (TABS.find((t) => t[0] === k) || [0, '', k])[2];
const tabIcon = (k) => (TABS.find((t) => t[0] === k) || [0, '•'])[1];
const GI = {}; let GI_BUSY = false;
const loadGameIcons = (after) => { if (GI_BUSY || !TT?.ui?.kit?.icon || !document.body) return; GI_BUSY = true;
const hold = el('div', 'position:fixed;left:-999px;top:-999px;width:1px;height:1px;overflow:hidden;pointer-events:none'); document.body.append(hold);
const names = [...new Set(Object.values(TAB_GI).concat(['refresh', 'message', 'close', 'lock', 'info']))];
for (const n of names) { const e = safe(() => TT.ui.kit.icon({ name: n, size: 18 }), null); if (e) { e.dataset.n = n; hold.append(e); } }
let tries = 0; const grab = () => { tries++; for (const e of hold.children) { if (e.innerHTML && !GI[e.dataset.n]) GI[e.dataset.n] = e.innerHTML; }
if (Object.keys(GI).length < names.length && tries < 20) setTimeout(grab, 150); else { hold.remove(); if (after) safe(after); } };
setTimeout(grab, 120); };
const gicon = (name, fb, size) => { const w = el('span', 'display:inline-grid;place-items:center;width:' + (size || 18) + 'px;height:' + (size || 18) + 'px;line-height:1;flex:0 0 auto;' + F(size ? size - 2 : 16)); if (GI[name]) w.innerHTML = GI[name]; else w.textContent = fb || '•'; return w; };
const LIVE = new Set();
const scrollBox = (n) => { for (let p = n && n.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowY; if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return p; } return null; };
let lastAuto = 0; let LAST_TOUCH = 0;
const touched = () => { LAST_TOUCH = Date.now(); };
const autoSync = () => {
if (!CFG.tuDongBo) return; const now = Date.now(); if (now - lastAuto < 1200) { clearTimeout(autoSync._t); autoSync._t = setTimeout(autoSync, 1300); return; } lastAuto = now;
for (const v of [...LIVE]) {
if (!v.root.isConnected) { LIVE.delete(v); continue; }
const f = document.activeElement; if (f && v.root.contains(f) && /INPUT|TEXTAREA|SELECT/.test(f.tagName)) continue;
if (TIP && v.root.contains(TIP_SRC)) continue;
if (Date.now() - LAST_TOUCH < 2500) { clearTimeout(autoSync._t); autoSync._t = setTimeout(autoSync, 2600); continue; }
safe(() => v.redraw(true));
}
};
const rebuildAll = () => { for (const v of [...LIVE]) { if (!v.root.isConnected) { LIVE.delete(v); continue; } const h = v.root.parentElement; LIVE.delete(v); if (WIN.el && WIN.el.contains(v.root)) continue; v.root.remove(); if (h) render(h); } if (WIN.el) WIN.open(); };
const ownDongPhu = (ctx) => !!ctx && Object.values(ctx.run.noiChon || {}).some((v) => v && v.chuNhan === 'nguoi_choi' && v.dongPhu);
const ownPhapBao = (ctx) => !!ctx && (!!ctx.run.nhanVat.natal || Object.keys(ctx.run.nhanVat.tuiDo || {}).some((id) => safe(() => ctx.content.items.get(id)?.loai === 'phap_khi', false)));
const ownPet = (ctx) => !!ctx && ((ctx.run.nhanVat.familiars || []).length > 0 || Object.keys(ctx.run.nhanVat.tuiDo || {}).some((id) => safe(() => ctx.content.items.get(id)?.loai === 'trung_thu', false)));
const ownSect = (ctx) => !!ctx && !!safe(() => G().tongMonView && G().tongMonView(), null);
const GROUPS = [
{ k: 'tl', ten: 'Tu luyện', ic: 'tl', gi: 'ascend', items: [
{ k: 'mt', ten: 'Lộ trình', ic: 'i_mt', parts: [['bk', ['bk_cn'], '_main'], ['tq', ['tq_moi']]], help: 'bk' },
{ k: 'nv', ten: 'Nhân vật', ic: 'i_nv', v: 'tq', secs: ['tq_cg', 'tq_tp', 'tq_cs', 'tq_an'], help: 'tq' },
{ k: 'km', ten: 'Kinh mạch', ic: 'x_swirl', v: 'km', whole: true },
{ k: 'dp', ten: 'Động phủ', ic: 'i_dp', v: 'tq', secs: ['tq_dp'], show: ownDongPhu },
{ k: 'pb', ten: 'Pháp bảo', ic: 'i_pb', v: 'pbv', whole: true, show: ownPhapBao },
{ k: 'nl', ten: 'Ngự linh', ic: 'i_nl', v: 'nlv', whole: true, show: ownPet } ] },
{ k: 'td', ten: 'Tự động', ic: 'td', gi: 'war', items: [
{ k: 'hop', ten: 'Hộp tin', ic: 'i_hop', v: 'hop', whole: true },
{ k: 'san', ten: 'Tự Săn', ic: 'i_san', parts: [['td', ['td_san', 'td_cd']]], help: 'td' },
{ k: 'rr', ten: 'Luân Hồi', ic: 'i_rr', v: 'td', secs: ['td_rr'], help: 'td' } ] },
{ k: 'tim', ten: 'Tìm đồ', ic: 'do', gi: 'treasury', items: [
{ k: 'canh', ten: 'Canh đồ', ic: 'i_canh', v: 'do', sec: '_main', help: 'do' },
{ k: 'db', ten: 'Dị bảo', ic: 'i_db', v: 'dibao', whole: true },
{ k: 'tk', ten: 'Tìm', ic: 'i_tra', v: 'timc', whole: true },
{ k: 'ct', ten: 'Chế tạo', ic: 'i_ct', v: 'ct', whole: true },
{ k: 'tui', ten: 'Túi đồ', ic: 'x_bag', v: 'tui', whole: true } ] },
{ k: 'th', ten: 'Hồng Trần', ic: 'gh', gi: 'banner', items: [
{ k: 'qd', ten: 'Quanh đây', ic: 'i_qd', parts: [['qdv', null, null, null, true], ['tim', ['tim_lk']]] },
{ k: 'bc', ten: 'Bí cảnh', ic: 'x_globe', parts: [['bc', null, null, null, true]] },
{ k: 'nm', ten: 'Quan hệ', ic: 'i_nm', v: 'nm', chips: '*' },
{ k: 'tm', ten: 'Tông môn', ic: 'i_tm', parts: [['tmv', null, null, null, true], ['tim', ['tim_tm']]] } ] },
{ k: 'them', ten: 'Thêm', ic: 'bk', gi: 'build', items: [
{ k: 'gt', ten: 'Cài đặt', ic: 'i_gt', v: 'gt', sec: '_main', secs: ['gt_kiep', 'gt_an', 'gt_luu', 'gt_dev'] },
{ k: 'mat', ten: 'Bảo vệ mắt', ic: 'i_kinh', v: 'mat', whole: true },
{ k: 'hd', ten: 'Hướng dẫn', ic: 'i_hd', v: 'gt', secs: ['gt_tour', 'gt_codi', 'gt_hd', 'gt_moi'] },
{ k: 'uh', ten: 'Ủng Hộ', ic: 'i_uh', v: 'uh', whole: true } ] },
];
const itemShown = (it, ctx) => !it.show || !!safe(() => it.show(ctx), true);
const thietBi = () => { const w = window.innerWidth, h = window.innerHeight; const touch = safe(() => matchMedia('(pointer:coarse)').matches, false);
if (touch && Math.min(w, h) < 600) return 'dt'; if (touch) return 'tb'; return w >= 1100 ? 'pc' : 'tb'; };
const autoLook = () => { if (CFG.tuThietBi === false) return; const d = thietBi(); CFG.size = d === 'dt' ? 's' : d === 'tb' ? 'm' : 'l'; CFG.boCuc = d === 'pc' ? 'trai' : 'duoi'; };
autoLook(); { let rt = null; window.addEventListener('resize', () => { if (CFG.tuThietBi === false) return; clearTimeout(rt); rt = setTimeout(() => { const s0 = CFG.size + CFG.boCuc; autoLook(); if (s0 !== CFG.size + CFG.boCuc) safe(rebuildAll); }, 400); }); }
const OLD_TAB = { tq: ['tl', 'nv'], bk: ['tl', 'mt'], td: ['td', 'san'], do: ['tim', 'canh'], ct: ['tim', 'ct'], dh: ['tim', 'canh'], lich: ['th', 'qd'], dibao: ['tim', 'db'], nm: ['th', 'nm'], uh: ['them', 'uh'], gt: ['them', 'gt'] };
CFG.sub = CFG.sub || {}; if (!CFG.sub.g_tim) CFG.sub.g_tim = 'tk';
if (!CFG.nhom || !GROUPS.some((g) => g.k === CFG.nhom)) { const o = OLD_TAB[CFG.tab]; CFG.nhom = o ? o[0] : 'tl'; if (o) CFG.sub['g_' + o[0]] = o[1]; }
const INK = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
+ '<filter id="htt-ink" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="0.9"/></filter>'
+ '<symbol id="htt-i-tl" viewBox="0 0 32 32"><g filter="url(#htt-ink)"><circle cx="16" cy="16" r="11" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.4"/><path d="M16 5 A11 11 0 0 1 16 27 A5.5 5.5 0 0 1 16 16 A5.5 5.5 0 0 0 16 5 Z" fill="var(--htt-muc,#2b2b2b)"/></g><circle cx="16" cy="10.5" r="1.8" fill="var(--giay,#f0e9d6)"/><circle cx="16" cy="21.5" r="1.8" fill="var(--htt-son,#a8322a)"/></symbol>'
+ '<symbol id="htt-i-td" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-linecap="round"><path d="M6 26 L24 6" stroke-width="2.6"/><path d="M26 26 L8 6" stroke-width="2.6"/><path d="M9 19 L13 23 M23 19 L19 23" stroke-width="2.2"/></g><circle cx="16" cy="16" r="2" fill="var(--htt-son,#a8322a)"/><path d="M5 27 l-1.5 1.5 M27 27 l1.5 1.5" stroke="var(--htt-son,#a8322a)" stroke-width="2" stroke-linecap="round"/></symbol>'
+ '<symbol id="htt-i-do" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-linecap="round"><circle cx="13.5" cy="13.5" r="8" stroke-width="2.6"/><path d="M19.5 19.5 L27 27" stroke-width="3.2"/><path d="M9.5 11 Q11 8.5 14 8.5" stroke-width="1.4"/></g><circle cx="13.5" cy="13.5" r="2.2" fill="var(--htt-son,#a8322a)"/></symbol>'
+ '<symbol id="htt-i-lich" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-linecap="round" stroke-linejoin="round"><path d="M2 26 L10 15 L15 21 L20 13 L30 26" stroke-width="2.4"/><path d="M8 26 Q16 23 24 26" stroke-width="1.5" opacity=".6"/></g><circle cx="23" cy="7.5" r="4" fill="var(--htt-son,#a8322a)"/></symbol>'
+ '<symbol id="htt-i-bk" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-linecap="round"><rect x="6" y="5" width="20" height="22" rx="1.5" stroke-width="2"/><path d="M4 6.5 Q6 3 8 6.5 V26 Q6 29 4 26 Z" stroke-width="2.2" fill="#e5dcc4"/><path d="M12 10 V22 M16 10 V18 M20 10 V22" stroke-width="1.6"/></g><rect x="19" y="21" width="5" height="5" rx=".6" fill="var(--htt-son,#a8322a)"/></symbol>'
+ '<symbol id="htt-i-gh" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-linecap="round" stroke-linejoin="round"><path d="M2 15 L8 8 L12 12 L17 5.5 L23 12.5" stroke-width="2.3"/><path d="M2 21 Q7 18.6 12 21 T22 21 T30 20" stroke-width="2"/><path d="M4 27 Q9 24.6 14 27 T24 27" stroke-width="1.5" opacity=".55"/><path d="M16 16.2 H27.5 L25.3 19 H18.2 Z" fill="var(--htt-muc,#2b2b2b)" stroke-width="1.4"/><path d="M21.5 16.2 V10.5 L25 14.6" stroke-width="1.4"/></g><circle cx="27" cy="6" r="3" fill="var(--htt-son,#a8322a)"/></symbol>'
+ '<symbol id="htt-i-i_mt" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="15" cy="17" r="10"/><circle cx="15" cy="17" r="4.5"/><path d="M15 17 L27 5 M22 5 H27 V10"/></g><circle cx="15" cy="17" r="1.8" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_nv" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="10" r="5"/><path d="M6 28 Q7 18 16 18 Q25 18 26 28"/></g><circle cx="16" cy="23" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_dp" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 28 H28 M7 28 V16 Q16 4 25 16 V28 M12 28 V20 Q16 15 20 20 V28"/></g><circle cx="16" cy="10" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_pb" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 25 L23 9 M23 9 L26 6 M19 7 L25 13 M6 22 L10 26 M5 27 L7 25"/></g><circle cx="24.5" cy="7.5" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_nl" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="16" cy="21" rx="6" ry="5"/><circle cx="8.5" cy="13.5" r="2.4"/><circle cx="13.5" cy="9" r="2.4"/><circle cx="19" cy="9" r="2.4"/><circle cx="24" cy="13.5" r="2.4"/></g><circle cx="16" cy="21" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_cn" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7 Q11 5 16 8 Q21 5 27 7 V26 Q21 24 16 27 Q11 24 5 26Z M16 8 V27"/></g><rect x="20" y="10" width="3" height="4" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_hop" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 22 V14 Q9 7 16 7 Q23 7 23 14 V22 L26 25 H6Z M13 27 Q16 30 19 27 M16 4 V7"/></g><circle cx="23" cy="9" r="2.2" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_san" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26 L22 10 M18 8 L24 8 L24 14 M8 18 L14 24"/><path d="M4 9 Q8 5 12 8 M20 25 Q24 28 28 23"/></g><circle cx="22" cy="10" r="1.7" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_nk" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5 H24 V27 H8Z M12 11 H20 M12 16 H20 M12 21 H17"/></g><circle cx="21" cy="22" r="1.7" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_rr" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M26 16 A10 10 0 1 1 22 8 M22 3 V8 H27"/><path d="M16 11 Q20 16 16 21 Q12 16 16 11Z"/></g><circle cx="16" cy="16" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_canh" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 Q16 5 28 16 Q16 27 4 16Z"/><circle cx="16" cy="16" r="4"/></g><circle cx="16" cy="16" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_db" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4 L26 12 L16 28 L6 12Z M6 12 H26 M12 12 L16 28 L20 12 M11 4.5 L12 12 M21 4.5 L20 12"/></g><circle cx="16" cy="9" r="1.5" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_ct" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13 H24 L22 26 Q16 29 10 26Z M11 13 Q11 7 16 7 Q21 7 21 13 M5 29 H27"/></g><path d="M14 20 q2 -4 4 0" stroke="var(--htt-son,#a8322a)" stroke-width="1.8" fill="none"/></symbol><symbol id="htt-i-i_tra" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="13" r="8"/><path d="M19 19 L27 27"/></g><circle cx="13" cy="13" r="1.8" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_qd" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="11"/><path d="M16 5 V8 M16 24 V27 M5 16 H8 M24 16 H27 M12 20 L14 14 L20 12 L18 18Z"/></g><circle cx="16" cy="16" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_nm" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="4"/><circle cx="22" cy="12" r="3.4"/><path d="M3 26 Q4 18 11 18 Q18 18 19 26 M18 19 Q22 17 26 19 Q29 21 29 26"/></g><circle cx="16.5" cy="22" r="1.5" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_tm" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 Q16 4 28 12 M7 12 V20 M25 12 V20 M3 20 Q16 14 29 20 M9 20 V28 M23 20 V28 M5 28 H27 M14 28 V23 H18 V28"/></g><circle cx="16" cy="9" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_gt" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="5"/><path d="M16 3 V8 M16 24 V29 M3 16 H8 M24 16 H29 M7 7 L10.5 10.5 M21.5 21.5 L25 25 M7 25 L10.5 21.5 M21.5 10.5 L25 7"/></g><circle cx="16" cy="16" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_kinh" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9.5" cy="18" r="5.5"/><circle cx="22.5" cy="18" r="5.5"/><path d="M15 17 Q16 15.5 17 17 M4 17 L2.5 11 M28 17 L29.5 11"/></g><circle cx="22.5" cy="18" r="1.4" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_hd" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 5 H22 L26 9 V27 H7Z M22 5 V9 H26 M12 14 Q12 10 16 10 Q20 10 20 13 Q20 16 16 17 V19"/></g><circle cx="16" cy="23" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-i_uh" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 27 Q4 19 5 11 Q6 5 11 5 Q14 5 16 9 Q18 5 21 5 Q26 5 27 11 Q28 19 16 27Z"/></g><circle cx="16" cy="15" r="1.8" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_dd" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="14" r="9"/><path d="M9 27 H23 M11 23 L13 27 M21 23 L19 27"/></g><path d="M12 12 q3 -4 6 0" stroke="var(--htt-son,#a8322a)" stroke-width="2" fill="none"/></symbol><symbol id="htt-i-x_up" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 28 V6 M9 13 L16 6 L23 13 M6 28 H26"/></g><circle cx="16" cy="20" r="2" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_gem" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 6 H22 L27 12 L16 27 L5 12Z M5 12 H27 M12 12 L16 27 L20 12"/></g><circle cx="16" cy="9" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_wall" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="22" height="18"/><path d="M5 13 H27 M5 19 H27 M12 7 V13 M20 13 V19 M12 19 V25"/></g><circle cx="22" cy="10" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_band" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 21 L21 7 Q25 3 28 6 Q31 9 26 13 L12 27 Q8 31 5 28 Q2 25 7 21Z M12 14 L19 21"/></g><circle cx="16" cy="16" r="1.5" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_swirl" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16 Q16 12 19 13 Q23 15 21 19 Q18 24 12 21 Q6 17 9 11 Q13 4 21 6 Q29 9 27 18"/></g><circle cx="16" cy="16" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_lotus" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 25 Q9 19 11 10 Q16 14 16 25 Q16 14 21 10 Q23 19 16 25Z M16 25 Q6 25 4 16 Q9 16 13 21 M16 25 Q26 25 28 16 Q23 16 19 21 M6 28 H26"/></g><circle cx="16" cy="15" r="1.5" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_heart" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 27 Q4 19 5 11 Q6 5 11 5 Q14 5 16 9 Q18 5 21 5 Q26 5 27 11 Q28 19 16 27Z"/></g><circle cx="16" cy="15" r="1.8" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_shop" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12 L7 5 H25 L28 12 Q25 16 22 12 Q19 16 16 12 Q13 16 10 12 Q7 16 4 12Z M6 14 V27 H26 V14 M13 27 V20 H19 V27"/></g><circle cx="16" cy="9" r="1.4" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_ban" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5 H20 L18 10 H14Z M14 10 Q6 15 7 22 Q8 28 16 28 Q24 28 25 22 Q26 15 18 10"/></g><circle cx="16" cy="20" r="3.2" fill="none" stroke="var(--htt-son,#a8322a)" stroke-width="2"/></symbol><symbol id="htt-i-x_ham" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 27 L17 15 M13 7 L21 15 L25 11 L17 3Z"/></g><circle cx="19" cy="9" r="1.4" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_pin" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 28 Q7 18 7 12 A9 9 0 0 1 25 12 Q25 18 16 28Z"/></g><circle cx="16" cy="12" r="3" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_warn" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4 L29 27 H3Z M16 12 V19"/></g><circle cx="16" cy="23" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_gift" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12 H27 V17 H5Z M7 17 V28 H25 V17 M16 12 V28 M16 12 Q10 4 8 8 Q7 12 16 12 Q22 4 24 8 Q25 12 16 12"/></g><circle cx="16" cy="20" r="1.4" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_out" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18 V27 H26 V18 M16 21 V5 M10 11 L16 5 L22 11"/></g><circle cx="16" cy="24" r="1.4" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_scale" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 5 V27 M9 27 H23 M6 9 H26 M6 9 L3 18 Q6 21 9 18 Z M26 9 L23 18 Q26 21 29 18Z"/></g><circle cx="16" cy="6" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_list" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5 H24 V27 H8Z M12 11 H20 M12 16 H20 M12 21 H17"/></g><circle cx="21" cy="22" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_bird" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 15 Q9 9 15 15 Q21 9 29 13 Q22 15 19 21 Q14 25 8 22 Q12 19 15 15"/></g><circle cx="24" cy="12.5" r="1.2" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_skull" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18 Q4 5 16 5 Q28 5 25 18 L22 21 V26 H10 V21Z M13 26 V22 M19 26 V22"/><circle cx="12" cy="14" r="2.2"/><circle cx="20" cy="14" r="2.2"/></g><circle cx="16" cy="18.5" r="1.2" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_run" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12 H14 M3 17 H12 M6 22 H13 M15 16 L27 16 M21 10 L27 16 L21 22"/></g><circle cx="27" cy="16" r="1.5" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_back" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7 L6 13 L12 19 M6 13 H20 Q27 13 27 20 Q27 27 20 27 H11"/></g><circle cx="6" cy="13" r="1.5" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_lock" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="14" width="18" height="13" rx="2"/><path d="M11 14 V10 Q11 5 16 5 Q21 5 21 10 V14"/></g><circle cx="16" cy="20" r="2" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_hour" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4 H24 M8 28 H24 M10 4 Q10 12 16 16 Q22 12 22 4 M10 28 Q10 20 16 16 Q22 20 22 28"/></g><path d="M13 25 Q16 21 19 25Z" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_cal" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="7" width="22" height="20" rx="1"/><path d="M5 13 H27 M11 4 V9 M21 4 V9"/></g><rect x="17" y="18" width="5" height="5" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_leaf" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26 Q6 8 26 6 Q26 24 8 26 M6 26 L18 14"/></g><circle cx="18" cy="14" r="1.5" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_eye" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16 Q16 5 28 16 Q16 27 4 16Z"/><circle cx="16" cy="16" r="4"/></g><circle cx="16" cy="16" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_bag" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12 H24 L26 28 H6Z M12 12 Q12 5 16 5 Q20 5 20 12"/></g><circle cx="16" cy="19" r="1.6" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_phone" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="14" height="26" rx="2.5"/><path d="M14 25 H18"/></g><circle cx="16" cy="7" r="1" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_pc" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="6" width="24" height="15" rx="1"/><path d="M12 26 H20 M16 21 V26"/></g><circle cx="16" cy="13.5" r="1.5" fill="var(--htt-son,#a8322a)"/></symbol><symbol id="htt-i-x_globe" viewBox="0 0 32 32"><g filter="url(#htt-ink)" fill="none" stroke="var(--htt-muc,#2b2b2b)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="11"/><path d="M5 16 H27 M16 5 Q9 16 16 27 Q23 16 16 5"/></g><circle cx="16" cy="16" r="1.5" fill="var(--htt-son,#a8322a)"/></symbol>'
+ '</defs></svg>';
const ensureInk = () => { if (document.getElementById('htt-ink') || !document.body) return; const d = document.createElement('div'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; d.innerHTML = INK; document.body.append(d); };
const INK_MAU = { mau: ['#2b2b2b', '#a8322a'], muc: ['#2b2b2b', '#2b2b2b'], son: ['#7a1f1a', '#c0392b'] };
const inkIcon = (id, size) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('width', size); s.setAttribute('height', size); s.setAttribute('aria-hidden', 'true');
const u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#htt-i-' + id); s.append(u); return s; };
const HAN = { tl: '修', td: '動', tim: '尋', th: '塵', them: '雜' };
const gameIconMode = () => safe(() => { const o = TT.state().meta?.settings?.['tu-tien.icons'] ?? JSON.parse(localStorage.getItem('tu-tien.icons') || '{}'); return o && o.ui === 'han' ? 'han' : 'an'; }, 'an');
const hanIcon = (ch, size) => { const s = el('span', 'display:inline-grid;place-items:center;width:' + size + 'px;height:' + size + 'px;box-sizing:border-box;border:1.6px solid var(--htt-son,#a8322a);border-radius:3px;color:var(--htt-son,#a8322a);'
+ 'font:700 ' + Math.round(size * 0.64) + 'px/1 "Noto Serif TC","Noto Serif SC","Noto Serif JP","Noto Serif",serif;background:rgba(168,50,42,.06)'); s.textContent = ch; s.setAttribute('aria-hidden', 'true'); return s; };
const iconMode = () => (CFG.bieuTuong === 'theo' ? (gameIconMode() === 'han' ? 'han' : 'tm') : CFG.bieuTuong);
const groupIcon = (g, size) => { const m = iconMode(); if (m === 'han' && HAN[g.k]) return hanIcon(HAN[g.k], size); if (m === 'game' && GI[g.gi]) return gicon(g.gi, '•', size); return inkIcon(g.ic, size); };
const gameCoChu = () => { const v = parseFloat(safe(() => getComputedStyle(document.documentElement).getPropertyValue('--co-chu'), '')); return v > 0 && v < 3 ? v : 1; };
const applyLook = (root) => { if (!root) return; const m = INK_MAU[CFG.mauIcon] || INK_MAU.mau; root.style.setProperty('--htt-muc', m[0]); root.style.setProperty('--htt-son', m[1]);
root.style.setProperty('--co-chu', String(Math.round(gameCoChu() * (Number(CFG.coChu) || 1) * 1000) / 1000)); root.classList.toggle('htt-thoang', CFG.matDo === 'thoang');
const rw = (WIN && WIN.el ? WIN.el.offsetWidth : 0) || Math.min(window.innerWidth, SIZE[CFG.size] || 430); const kieu = CFG.kieuMay && CFG.kieuMay !== 'tu' ? CFG.kieuMay : (rw / (gameCoChu() * (Number(CFG.coChu) || 1)) < 330 ? 'hep' : '');
root.classList.toggle('htt-hep', kieu === 'hep'); root.classList.toggle('htt-pc2', rw >= 560 && thietBi() === 'pc'); root.classList.toggle('htt-nhe', cheDoNhe()); };
const mayYeu = () => { const nhan = navigator.hardwareConcurrency || 4; const ram = navigator.deviceMemory || 4; const cham = matchMedia && matchMedia('(pointer:coarse)').matches; return (cham && (nhan <= 6 || ram <= 3)) || nhan <= 2; };
const cheDoNhe = () => CFG.nhe === 'bat' || (CFG.nhe !== 'tat' && mayYeu());
const ordered = (arr, key) => { const o = (CFG.thuTu || {})[key]; if (!Array.isArray(o)) return arr; const ix = (k) => { const i = o.indexOf(k); return i < 0 ? 999 : i; }; return [...arr].sort((p, q) => ix(p.k) - ix(q.k)); };
const sortable = (box, key) => { let t = null; let st = null; let block = 0;
const kids = () => [...box.children].filter((c) => c.dataset && c.dataset.k);
const stop = (save) => { clearTimeout(t); t = null; if (!st) return; const was = st.on; const e0 = st.el; st = null;
if (!was) return; e0.style.opacity = ''; e0.style.outline = ''; block = Date.now();
if (save) { CFG.thuTu = CFG.thuTu || {}; CFG.thuTu[box._key ? box._key() : key] = kids().map((c) => c.dataset.k); saveCfg(); act('xếp lại ' + key); toast('Đã lưu thứ tự mới.'); } };
box.addEventListener('pointerdown', (e) => { const sec = Number(CFG.giuKeo ?? 3); if (!sec) return; const e0 = e.target.closest && e.target.closest('[data-k]'); if (!e0 || e0.parentElement !== box) return;
st = { el: e0, x: e.clientX, y: e.clientY, id: e.pointerId, on: false };
t = setTimeout(() => { if (!st) return; st.on = true; e0.style.opacity = '.7'; e0.style.outline = '2px dashed var(--chu-do,#7a1f1a)'; safe(() => navigator.vibrate && navigator.vibrate(30)); safe(() => e0.setPointerCapture(st.id)); toast('Kéo sang chỗ mới rồi thả tay để lưu.'); }, sec * 1000); });
box.addEventListener('pointermove', (e) => { if (!st) return;
if (!st.on) { if (Math.hypot(e.clientX - st.x, e.clientY - st.y) > 8) { clearTimeout(t); st = null; } return; }
e.preventDefault(); const ov = document.elementFromPoint(e.clientX, e.clientY); const over = ov && ov.closest && ov.closest('[data-k]'); if (!over || over === st.el || over.parentElement !== box) return;
const r = over.getBoundingClientRect(); const bb = box.getBoundingClientRect(); const col = bb.height > bb.width * 1.5;
const after = col ? e.clientY > r.top + r.height / 2 : e.clientX > r.left + r.width / 2; box.insertBefore(st.el, after ? over.nextSibling : over); });
box.addEventListener('touchmove', (e) => { if (st && st.on) e.preventDefault(); }, { passive: false });
box.addEventListener('contextmenu', (e) => { if (st) e.preventDefault(); });
box.addEventListener('pointerup', () => stop(true)); box.addEventListener('pointercancel', () => stop(false));
box.addEventListener('click', (e) => { if (Date.now() - block < 450) { e.stopPropagation(); e.preventDefault(); } }, true); };
const EMO = { '🎯': 'i_mt', '🔮': 'x_dd', '👁': 'x_eye', '💎': 'x_gem', '🧱': 'x_wall', '🩹': 'x_band', '🌀': 'x_swirl', '🪷': 'x_lotus', '🏯': 'i_tm', '💞': 'x_heart', '🗡': 'i_san', '⚔': 'i_san',
'⚙': 'i_gt', '🎲': 'i_rr', '📜': 'i_nk', '🐾': 'i_nl', '🏪': 'x_shop', '🔨': 'x_ham', '📍': 'x_pin', '🔍': 'i_tra', '🔎': 'i_tra', '📖': 'i_cn', '⚠': 'x_warn', '✨': 'i_db', '🎁': 'x_gift', '📤': 'x_out',
'📈': 'x_up', '⚖': 'x_scale', '📋': 'x_list', '🏠': 'i_dp', '🕊': 'x_bird', '💀': 'x_skull', '🏃': 'x_run', '↩': 'x_back', '🔒': 'x_lock', '🔓': 'x_lock', '⏳': 'x_hour', '🗓': 'x_cal', '🌿': 'x_leaf',
'👤': 'i_nv', '📱': 'x_phone', '📟': 'x_phone', '💻': 'x_pc', '🌐': 'x_globe', '💾': 'x_out', '📄': 'x_list', '🙏': 'i_uh', '🎒': 'x_bag', '📦': 'x_out', '🌸': 'x_lotus', '🗺': 'i_qd', '➤': 'x_run', '🌀': 'x_globe', '💎': 'x_gem', '📜': 'x_list', '🚪': 'x_out', '✳': 'x_eye', '🌬': 'x_leaf', '🌊': 'x_globe', '🌿': 'x_leaf', '🏪': 'x_shop', '↺': 'x_back', '💰': 'x_ban' };
const EDOT = { '🟢': '#3d8a4a', '🟡': '#c9a032', '🔴': '#c4472c', '🟣': '#6a1b7a', '⚪': '#cfc4aa' };
const EMO_RE = new RegExp('(' + [...Object.keys(EMO), ...Object.keys(EDOT)].map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\ufe0f?', 'gu');
const inkify = (root) => { if (!root) return; const host = root.nodeType === 3 ? root.parentNode : root; if (!host || !host.ownerDocument) return;
const w = document.createTreeWalker(host, NodeFilter.SHOW_TEXT); const todo = []; let n;
while ((n = w.nextNode())) { const p = n.parentNode; if (!p || /^(OPTION|SELECT|TEXTAREA|SCRIPT|STYLE)$/.test(p.nodeName) || (p.closest && p.closest('.htt-noink'))) continue; EMO_RE.lastIndex = 0; if (EMO_RE.test(n.data)) todo.push(n); }
for (const t of todo) { const f = document.createDocumentFragment(); let last = 0; const d = t.data; EMO_RE.lastIndex = 0; let m;
while ((m = EMO_RE.exec(d))) { if (m.index > last) f.append(d.slice(last, m.index)); const k = m[1];
if (EDOT[k]) { const s2 = document.createElement('span'); s2.className = 'htt-dot'; s2.style.background = EDOT[k]; f.append(s2); }
else { const s2 = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s2.setAttribute('viewBox', '0 0 32 32'); s2.setAttribute('class', 'htt-ii'); s2.setAttribute('aria-hidden', 'true');
const u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#htt-i-' + EMO[k]); s2.append(u); f.append(s2); }
last = m.index + m[0].length; }
if (last < d.length) f.append(d.slice(last)); t.replaceWith(f); } };
const inkWatch = (root) => { inkify(root); if (!window.MutationObserver) return; const q = new Set(); let raf = 0;
const go = () => { raf = 0; const ds = [...q].filter((x) => x.isConnected); q.clear(); const set = new Set(ds); for (const x of ds) { let p = x.parentNode, trung = false; while (p && p !== root) { if (set.has(p)) { trung = true; break; } p = p.parentNode; } if (!trung) safe(() => inkify(x)); } };
new MutationObserver((ms) => { for (const m of ms) for (const x of m.addedNodes) if (x.nodeType === 1 ? !(x.getAttribute && x.getAttribute('class') === 'htt-ii') : x.nodeType === 3) q.add(x); if (q.size && !raf) raf = requestAnimationFrame(go); }).observe(root, { childList: true, subtree: true }); };
let DATA_VER = 0;
function render(host, footer) {
ensureCss(); ensureInk();
const root = el('div', 'padding:0 6px 8px;display:grid;grid-template-columns:minmax(0,1fr);gap:6px;width:100%;max-width:100%;min-width:0;box-sizing:border-box;overflow-x:clip;font-family:inherit;'
+ 'touch-action:pan-y;overscroll-behavior:contain;-webkit-text-size-adjust:100%;text-size-adjust:100%;-webkit-tap-highlight-color:transparent');
root.addEventListener('gesturestart', (e) => e.preventDefault());
root.addEventListener('dblclick', (e) => e.preventDefault());
root.addEventListener('touchmove', (e) => { if (e.touches && e.touches.length > 1) e.preventDefault(); e.stopPropagation(); }, { passive: false });
root.addEventListener('wheel', (e) => { e.stopPropagation(); if (e.ctrlKey) { e.preventDefault(); return; }
const sb = scrollBox(root) || (root.parentElement && root.parentElement.scrollHeight > root.parentElement.clientHeight ? root.parentElement : null); if (!sb) return;
const max = sb.scrollHeight - sb.clientHeight; if (max <= 0) return; e.preventDefault(); sb.scrollTop = Math.max(0, Math.min(max, sb.scrollTop + (e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * sb.clientHeight : e.deltaY))); hideTip(); }, { passive: false });
root.className = 'htt-root'; host.append(root); bindTips(root); applyLook(root); safe(() => inkWatch(root));
for (const ev of ['pointerdown', 'wheel', 'touchstart', 'keydown']) root.addEventListener(ev, touched, { passive: true });
const pin = el('div', 'position:sticky;top:0;z-index:5;margin:0 -6px;padding:6px 8px 0;background:var(--giay,#f0e9d6);border-bottom:1px solid var(--vien-hud,rgba(43,43,43,.25))');
const itemsBar = el('div', 'display:flex;flex-wrap:wrap;gap:0;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;border-bottom:1px solid var(--vien-hud,#cbbd9f)'); pin.append(itemsBar);
const area = el('div', 'display:grid;grid-template-columns:minmax(0,1fr);gap:6px;min-width:0');
const nav = el('nav', 'display:grid;gap:2px;padding:4px 4px calc(5px + env(safe-area-inset-bottom,0px));background:var(--nen-hud,#efe6d2);border-top:1px solid var(--vien-muc,rgba(43,43,43,.55))');
nav.className = 'htt-nav'; nav.setAttribute('aria-label', 'Nhóm chức năng');
if (!footer) { nav.style.position = 'sticky'; nav.style.bottom = '0'; nav.style.margin = '0 -6px -8px'; nav.style.zIndex = '5'; }
applyLook(nav);
const navBtns = {}; const cache = new Map();
let SB0 = null;
const sbox = () => { if (SB0 && SB0.isConnected && SB0.contains(root)) return SB0; const x = scrollBox(root) || (root.parentElement && /auto|scroll/.test(getComputedStyle(root.parentElement).overflowY) ? root.parentElement : null); if (x) SB0 = x; return x; };
const curItemKey = () => { const g = GROUPS.find((x) => x.k === CFG.nhom) || GROUPS[0]; const ik = CFG.sub['g_' + g.k]; return g.k + '/' + (g.items.some((i) => i.k === ik) ? ik : g.items[0].k); };
const saveScroll = () => { const sb = sbox(); if (sb) { CFG.cuon[curItemKey()] = Math.round(sb.scrollTop); saveCfg(); } };
root._save = saveScroll;
const buildItem = (it, box, again) => {
let ctx = ctxNow();
if (!ctx && it.k === 'rr') ctx = safe(() => ({ content: TT.game.env.content, run: null }), null);
const parts = it.parts || [[it.v, it.secs, it.sec, it.chips, it.whole]];
if (!ctx && !['gt', 'gd', 'uh', 'mat'].includes(it.v)) { box.append(card(null, 'Hãy vào kiếp chơi rồi mở lại. Mod tự nhận kiếp mới, file save vừa nạp hay trang vừa tải lại.')); return; }
if (it.k === 'nv' && ctx && ctx.run) safe(() => box.append(nvDau(ctx))); if (it.k === 'nv' && ctx && ctx.run) safe(() => box.append(buildCard(ctx)));
for (const [v, secs, sec, chips, whole] of parts) {
const miss = missing(v); if (miss.length) { DISABLED[it.k] = DISABLED[it.k] || 'Bản game này thiếu: ' + miss.join(', ') + ' (game đổi sau khi cập nhật).'; box.append(card('🔒 Phần này tạm tắt', 'Bản game này thiếu: ' + miss.join(', ') + '. Có thể game vừa cập nhật nên mod chưa khớp; các phần khác vẫn dùng được. Chờ bản mod mới.', 'vang')); continue; }
const tmp = el('div'); const caps = []; CAP = whole ? null : caps;
try { VIEWS[v](tmp, ctx, again); } catch (e) { note(e); ERRN[it.k] = (ERRN[it.k] || 0) + 1;
if (ERRN[it.k] >= 3) { DISABLED[it.k] = 'Phần này lỗi nhiều lần (' + String(e.message || e).slice(0, 120) + '), có thể do game vừa cập nhật nên mod chưa khớp. Mod tạm tắt riêng phần này.'; }
if (!LOI_BAO) { LOI_BAO = true; notify('mod', 'loi|' + it.k, 'Mod gặp lỗi ở phần ' + it.ten, 'Các phần khác vẫn chạy. Báo lỗi: Thêm → Cài đặt → 🐞 Gửi Discord (mod chép sẵn, bạn chỉ việc dán).', { open: ['them', 'gt'] }); }
tmp.append(card('Lỗi khi mở phần này', String(e.message || e) + '. Các phần khác vẫn dùng được. Báo lỗi: Thêm → Cài đặt → 🐞 Gửi Discord.', 'do')); }
CAP = null;
const mains = [...tmp.children].filter((x) => x.dataset.htt !== 'ph');
if (whole || (!sec && !secs && !chips)) { box.append(...mains); continue; }
if (sec === '_main') box.append(...mains);
if (secs) { const got = secs.map((k) => caps.find((c) => c.key === k)).filter(Boolean);
if (got.length === 1 && !sec) { const it1 = got[0]; if (it1.sub) box.append(el('div', S.sub, it1.sub)); try { it1.build(box); } catch (e) { note(e); } }
else got.forEach((c, i) => box.append(section(c.key, String(c.title), c.build, it.open || (i === 0 && !sec), c.sub))); }
if (chips) { const list = chips === '*' ? caps : chips.map((k) => caps.find((c) => c.key === k)).filter(Boolean);
if (list.length) { const row2 = el('div', 'display:flex;flex-wrap:wrap;gap:4px'); const body = el('div', 'display:grid;grid-template-columns:minmax(0,1fr);gap:6px;min-width:0');
let cur = CFG.sub['c_' + it.k]; if (!list.some((c) => c.key === cur)) cur = list[0].key;
const pick = (k2) => { cur = k2; CFG.sub['c_' + it.k] = k2; saveCfg(); for (const c of row2.children) { const on = c.dataset.k === k2; c.className = on ? 'nut-chinh' : 'nut-phu'; c.style.fontWeight = on ? '700' : '400'; c.style.color = on ? 'var(--chu-do,#7a1f1a)' : ''; c.style.background = on ? 'rgba(122,31,26,.1)' : ''; c.style.borderColor = on ? 'var(--chu-do,#7a1f1a)' : ''; }
body.replaceChildren(); const c = list.find((x) => x.key === k2); if (c) { try { c.build(body); } catch (e) { note(e); } } };
for (const c of list) { const b = btn(String(c.title).replace(/^[^\p{L}\d(]+/u, ''), () => { act('chọn ' + c.key); pick(c.key); }, 'nut-phu'); b.dataset.k = c.key; b.style.padding = '4px 9px'; b.style.borderRadius = '14px'; b.style.fontSize = '12.5px'; row2.append(b); }
box.append(row2, body); pick(cur); } }
}
if (!box.children.length) box.append(el('div', S.sub + ';padding:8px 2px', it.empty || 'Chưa có gì ở đây.'));
};
const DUNG = { n: 0 };
const showItem = (g, it, keep) => {
const sb = sbox(); const top = sb ? sb.scrollTop : 0; const key = g.k + '/' + it.k;
if (!keep) hideTip();
CFG.nhom = g.k; CFG.sub['g_' + g.k] = it.k; saveCfg();
for (const c of itemsBar.children) { const on = c.dataset.k === it.k; c.style.color = on ? 'var(--chu-do,#7a1f1a)' : 'var(--muc,#2b2b2b)'; c.style.borderBottomColor = on ? 'var(--chu-do,#7a1f1a)' : 'transparent'; c.style.background = on ? 'rgba(122,31,26,.07)' : 'transparent'; }
let entry = cache.get(key);
if (!keep && (!entry || entry.ver !== DATA_VER)) {
area.replaceChildren(entry ? entry.box : el('div', 'padding:18px 4px;color:var(--muc);opacity:.6;' + F(13), '…'));
if (sb) sb.scrollTop = CFG.cuon[key] || 0;
const hen = ++DUNG.n; requestAnimationFrame(() => setTimeout(() => { if (hen !== DUNG.n || CFG.nhom !== g.k || CFG.sub['g_' + g.k] !== it.k) return; showItem(g, it, true); }, 0));
if (it.k !== 'hop') notiSeenAt(g.k, it.k); return; }
if (!entry || entry.ver !== DATA_VER || keep) {
const box = el('div', 'display:grid;grid-template-columns:minmax(0,1fr);gap:6px;min-width:0');
const again = () => { if (CFG.nhom !== g.k || CFG.sub['g_' + g.k] !== it.k) { cache.delete(key); return; } showItem(g, it, true); };
if (!WIN.el || !WIN.el.contains(area)) box.append(hdr(it.ten, it.help || it.v || '', () => { CTX_RUN = null; DATA_VER++; act('làm mới ' + key); cdChay('kiem', runChecks); showItem(g, it, true); toast('Đã đồng bộ với game.'); }));
else if (HELP[it.help || it.v]) { const hb = helpBtn(HELP[it.help || it.v]); hb.style.cssText += ';position:absolute;right:2px;top:-2px'; const hw = el('div', 'position:relative;height:0'); hw.append(hb); box.append(hw); }
if (DISABLED[it.k]) { box.append(card('🔒 Tạm tắt: ' + it.ten, DISABLED[it.k] + '\nCác phần khác của mod vẫn dùng bình thường. Báo lỗi: Thêm → Cài đặt → 🐞 Gửi Discord.', 'vang')); entry = { box, ver: DATA_VER }; cache.set(key, entry); area.replaceChildren(box); return; }
if (g.k === 'tim' && it.k === 'tk') safe(() => box.append(timChung(ctxNow(), root)));
const t0 = performance.now(); buildItem(it, box, again); const ms = performance.now() - t0; if (ms > 250) act('mục ' + key + ' dựng ' + Math.round(ms) + 'ms');
entry = { box, ver: DATA_VER }; cache.set(key, entry);
}
area.replaceChildren(entry.box);
if (sb) sb.scrollTop = keep ? top : (CFG.cuon[key] || 0);
if (it.k !== 'hop') notiSeenAt(g.k, it.k);
};
const showGroup = (gk, fromUser) => {
if (fromUser) saveScroll();
const g = GROUPS.find((x) => x.k === gk) || GROUPS[0]; CFG.nhom = g.k; if (fromUser) act('nhóm ' + g.k);
for (const k of Object.keys(navBtns)) { const on = k === g.k; const b = navBtns[k]; b.setAttribute('aria-current', on ? 'page' : 'false'); b.style.background = on ? 'rgba(122,31,26,.09)' : 'transparent'; b.style.color = on ? 'var(--chu-do,#7a1f1a)' : 'var(--muc,#2b2b2b)'; b.style.fontWeight = on ? '700' : '400'; b.style.boxShadow = on ? 'inset 0 2.5px 0 var(--chu-do,#7a1f1a)' : 'none'; }
itemsBar.replaceChildren();
const cx0 = ctxNow(); const vis = g.items.filter((it) => itemShown(it, cx0));
for (const it of ordered(vis, 'i_' + g.k)) { const c = el('button', 'flex:1 0 auto;min-width:56px;display:grid;justify-items:center;gap:1px;padding:5px 3px 4px;border:0;border-bottom:3px solid transparent;border-radius:4px 4px 0 0;background:none;cursor:pointer;touch-action:manipulation;font-weight:700;line-height:1.15;font-size:min(calc(11.5px * var(--co-chu,1)),12.5px)' + (DISABLED[it.k] ? ';opacity:.45' : ''));
c.append(inkIcon(it.ic || 'i_mt', 23), el('span', 'white-space:nowrap', (DISABLED[it.k] ? '🔒' : '') + it.ten));
c.style.position = 'relative'; const cd = el('span', 'position:absolute;top:3px;right:calc(50% - 17px);width:8px;height:8px;border-radius:50%;background:#c0221a;border:1.5px solid var(--giay,#f0e9d6);display:none'); c.append(cd); c._dot = cd;
c.type = 'button'; c.dataset.k = it.k; c.setAttribute('aria-label', it.ten); c.onclick = () => { if (CFG.sub['g_' + g.k] !== it.k) saveScroll(); act('mục ' + it.k); safe(() => demMuc(it.ten)); showItem(g, it); }; itemsBar.append(c); }
itemDots();
const ik = CFG.sub['g_' + g.k]; showItem(g, vis.find((i) => i.k === ik) || vis[0] || g.items[0]);
};
const side = CFG.boCuc === 'trai' && !!footer;
nav.style.gridTemplateColumns = side ? '1fr' : 'repeat(' + GROUPS.length + ',minmax(0,1fr))';
sortable(itemsBar, 'i_tmp'); itemsBar._key = () => 'i_' + CFG.nhom;
for (const g of ordered(GROUPS, 'nhom')) { const b = el('button', 'position:relative;display:grid;justify-items:center;align-content:center;gap:1px;min-height:50px;padding:3px 0;border:0;border-radius:6px;background:transparent;cursor:pointer;touch-action:manipulation;color:var(--muc,#2b2b2b);min-width:0;font-size:min(calc(12px * var(--co-chu,1)),13px)');
const nl = el('span', 'white-space:nowrap;line-height:1.1;overflow:hidden;max-width:100%', g.ten); nl.className = 'htt-nl'; b.append(groupIcon(g, 26), nl); b.type = 'button'; b.setAttribute('aria-label', g.ten);
const dot = el('span', 'position:absolute;top:4px;right:calc(50% - 20px);width:8px;height:8px;border-radius:50%;display:none;border:1.5px solid var(--giay,#f0e9d6)'); b.append(dot); b._dot = dot;
b.dataset.k = g.k; b.onclick = () => { if (g.k === 'them') safe(devGo); showGroup(g.k, true); }; navBtns[g.k] = b; nav.append(b); }
sortable(nav, 'nhom'); nav.style.webkitTouchCallout = 'none';
const itemDots = () => safe(() => { const tg = notiTargets(); for (const c of itemsBar.children) if (c._dot) c._dot.style.display = tg.has(CFG.nhom + '/' + c.dataset.k) ? 'block' : 'none'; });
const badges = () => safe(() => { const ctx = ctxNow(); if (!ctx) return; const tg = notiTargets();
const set = (k, c) => { const d = navBtns[k]?._dot; if (d) { d.style.display = c ? 'block' : 'none'; if (c) d.style.background = c; } };
for (const g of GROUPS) set(g.k, tg.has(g.k) ? '#c0221a' : null);
if (!tg.has('tl')) set('tl', buildShield(ctx).some((x) => x.muc === 'do' || x.muc === 'tim') ? MUC.do : null); if (!tg.has('td')) set('td', AUTO.on ? MUC.xanh : null); itemDots(); });
root._dots = badges;
root.append(pin, area); if (footer) footer.replaceChildren(nav); else root.append(nav);
showGroup(CFG.nhom); badges();
if (CFG.bieuTuong === 'game' && !Object.keys(GI).length) loadGameIcons(() => { for (const g of GROUPS) { const b = navBtns[g.k]; if (b) b.firstChild.replaceWith(groupIcon(g, 26)); } });
LIVE.add({ root, redraw: () => { const g = GROUPS.find((x) => x.k === CFG.nhom) || GROUPS[0]; const ik = CFG.sub['g_' + g.k]; showItem(g, g.items.find((i) => i.k === ik) || g.items[0], true); badges(); }, open: (gk, ik) => { if (ik) CFG.sub['g_' + gk] = ik; showGroup(gk, true); } });
}
const SEV = { tim: 0, do: 1, vang: 2, lam: 3, xanh: 4 };
const VN_IC = { tim: '🟣', do: '🔴', vang: '🟡', xanh: '🟢' }; const VN_ICO = { thuong: '🩹', tho: '⏳', hen: '🗓', binh: '🧱', dp: '📈', tv: '🪷', dinh: '🏔' };
const dinhNG = (nv) => { const R = C('kernel/realms') || {}; const mx = R.CANH_GIOI_MAX ?? ((R.CANH_GIOI || []).length - 1); return (nv.canhGioi | 0) >= (mx > 0 ? mx : 5) && nv.tieuCanhGioi >= (R.TIEU_MAX ?? 3); };
let BC_ENC = null; const binhNode = (ctx) => { if (!BC_ENC || BC_ENC.c !== ctx.content) { const s = new Set(); for (const d of ctx.content.encounters.values()) if (d && safe(() => JSON.stringify(d.choices || []).includes('co_duyen_binh_canh'), false)) s.add(d.id); BC_ENC = { c: ctx.content, s }; }
let best = null; for (const n of Object.values(ctx.run.nodes || {})) { if (!n || !n.encounter || !n.slot || !BC_ENC.s.has(n.encounter)) continue; if (typeof n.hetHanNam === 'number' && n.hetHanNam <= ctx.run.nam) continue; const y = n.slot === ctx.run.viTri ? 0 : travelY(ctx, n.slot); if (y === null || y > 3) continue;
if (!best || y < best.y) best = { slot: n.slot, y, ten: sachT(String(safe(() => ctx.content.encounters.get(n.encounter).ten, '') || 'cơ duyên')).replace(/\{[^}]*\}/g, '…') }; } return best; };
const henGap = (ctx, e) => { const tm = ctx.run.tongMon?.slot; if (!tm) return true; if (/tuyen_do|chieu_thu/.test(String(e.key || '')) || /tuyển đồ|chiêu thu đệ tử/i.test(String(e.ten || ''))) return false;  if (e.slot === tm) return true; return !(/tong_mon|dai_hoi/.test(String(e.key || '')) || /tuyển đồ|đại hội|chiêu thu đệ tử/i.test(String(e.ten || ''))); };
function nextStep(ctx, dp, next, maxTho) {
const run = ctx.run; const nv = run.nhanVat; const R = C('kernel/realms'); const tmax = R.TIEU_MAX ?? 3; const out = []; const L = [];
const con = maxTho ? maxTho - nv.tuoi : null; const sig = seedKey() + '|' + nv.canhGioi + '.' + nv.tieuCanhGioi; const top = dinhNG(nv);
const bo = CFG.vnBo && CFG.vnBo.sig === sig ? CFG.vnBo.k || {} : {};
if (CFG.tb.thuong !== false && Number(nv.thuongThe) > 0) L.push({ k: 'thuong', t: 'Chữa thương trước', x: 'Đang bị thương (mức ' + nv.thuongThe + '): bế quan dưỡng thương hoặc dùng đan trị thương. Đánh hay đột phá lúc bị thương rất dễ mất mạng.', muc: 'do', tim: ['chữa thương', 'mon'] });
if (CFG.tb.tho !== false && con !== null && con < maxTho * 0.1) L.push({ k: 'tho', t: 'Kéo dài thọ nguyên', x: 'Thọ chỉ còn ' + yrs(con) + (top ? ': tìm đan tăng thọ hoặc cơ duyên (đã ở đỉnh, không còn đột phá để cộng thọ).' : ': đột phá lên cảnh giới mới (được cộng thọ) hoặc tìm đan tăng thọ.'), muc: con < 10 ? 'tim' : 'do', tim: ['tăng thọ', 'mon'] });
if (CFG.tb.hen !== false) safe(() => { const qt = CFG.quanTam || {}; const e = buildHen(ctx).filter((h) => (h.biet || CFG.heLo) && h.hen - run.nam <= 1 && h.hen >= run.nam && henGap(ctx, h) && qt['sk|' + (h.key || h.ten + '|' + h.slot)]).sort((p, q) => p.hen - q.hen)[0];
if (e) L.push({ k: 'hen|' + (e.key || e.ten + '|' + e.slot), t: 'Tới hẹn: ' + e.ten, x: (e.slot ? placeName(ctx, e.slot) + ' · ' : '') + 'còn ' + yrs(e.hen - run.nam), muc: 'vang', slot: e.slot, qt: e.slot ? ['sk|' + (e.key || e.ten + '|' + e.slot), e.ten, e.slot, 'sk', e.hen] : null }); });
if (Number(nv.binhCanh) > 0) { const bn = safe(() => binhNode(ctx), null);
L.push(bn ? { k: 'binh', t: 'Phá bình cảnh', x: 'Gần đây có cơ duyên phá bình cảnh: ' + bn.ten + ' ở ' + placeName(ctx, bn.slot) + ' · đi ' + (bn.y > 0 ? yrs(bn.y) : 'tại chỗ') + '. Hoặc dùng đan phá bình cảnh khi bế quan.', muc: 'vang', slot: bn.slot, tim: ['phá bình cảnh', 'mon'] }
: { k: 'binh', t: 'Phá bình cảnh', x: 'Đang kẹt bình cảnh nên tu vi không lên. Dùng đan phá bình cảnh của cảnh giới này khi bế quan, hoặc chờ cơ duyên.', muc: 'vang', tim: ['phá bình cảnh', 'mon'] }); }
const need = safe(() => R.tuViCan(nv.canhGioi, nv.tieuCanhGioi), null);
if (top) L.push({ k: 'dinh', t: 'Đã đạt Nhân Gian Chí Tôn', x: 'Bản game hiện tại chưa mở cảnh giới cao hơn (Thiên Môn còn đóng), không cần đột phá nữa.', muc: 'xanh' });
else if (need && nv.tuVi >= need && nv.tieuCanhGioi >= tmax && dp && typeof dp.tiLe === 'number') L.push({ k: 'dp', t: 'Đột phá lên ' + (next?.ten || 'cảnh giới mới'), x: 'Tỉ lệ hiện tại ' + Math.round(dp.tiLe * 100) + '% (chưa tính đan). Xem Dự đoán đột phá bên dưới trước khi xung kích.', muc: dp.tiLe < 0.3 ? 'do' : dp.tiLe < 0.6 ? 'vang' : 'xanh', tim: ['đột phá ' + (next?.ten || tenCG(nv.canhGioi + 1)), 'mon'], sl: 1 });
else if (need && nv.tuVi < need) { const dps = Object.entries(run.noiChon || {}).filter(([, v]) => v && v.chuNhan === 'nguoi_choi' && v.dongPhu).map(([sl]) => sl);
L.push({ k: 'tv', t: 'Tích tu vi', x: 'Còn thiếu ' + num(Math.max(0, need - nv.tuVi)) + ' tu vi để lên ' + (nv.tieuCanhGioi >= tmax ? 'đột phá' : realmName(nv.canhGioi, nv.tieuCanhGioi + 1)) + ': bế quan' + (dps.length ? ' ở động phủ' : '') + ' hoặc dùng đan tu luyện.', muc: 'xanh', slot: dps[0] || null, tim: ['tu luyện', 'mon'] }); }
const v = L.find((x) => !bo[x.k]); const nBo = L.filter((x) => bo[x.k]).length; out.vk = v ? v.k : '';
if (v) { const m = v.muc || 'xanh'; const w = el('div', 'border-color:' + MUC[m] + ';background:' + MUC[m] + '1f;flex-wrap:wrap;border-width:2px;border-left-width:6px;border-radius:10px'); w.className = 'htt-next';
const tx = el('div', 'flex:1 1 12em;min-width:0;display:grid;gap:2px');
const tt = el('div', 'font-weight:800;line-height:1.25;' + F(14.5));    tt.append(el('span', 'color:' + MUC[m], VN_ICO[String(v.k).split('|')[0]] || VN_IC[m]), ' ' + v.t);
tx.append(el('div', 'font-weight:700;letter-spacing:.3px;color:' + MUC[m] + ';' + F(11.5), '🎯 VIỆC NÊN LÀM TIẾP'), tt, (() => { const x = el('div', S.sub + ';display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden', v.x || ''); x.title = v.x || ''; x.onclick = (e) => { e.stopPropagation(); x.style.webkitLineClamp = x.style.webkitLineClamp === 'unset' ? '2' : 'unset'; }; return x; })()); w.append(tx);
const nut = el('div', 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;flex:1 1 100%');
if (v.k === 'thuong') safe(() => { const p = danHoi(nv); if (p && p.id) { nut.append(btn('💊 Dùng ' + p.ten, () => { act('việc nên làm: dùng ' + p.ten); safe(() => G().useItem(p.id)); setTimeout(() => { DATA_VER++; for (const l of LIVE) safe(() => l.redraw()); }, 300); }, 'nut-chinh')); return; }
const can = safe(() => fn('kernel/time', 'namLanhHet')(nv), 0) || 0; if (!(can > 0)) return; const y = Math.max(1 / 12, can / 1.5 + 0.03); let hoi = 0; const bq = btn('🧘 Bế quan dưỡng thương (~' + yrs(y) + ')', () => { if (Date.now() > hoi) { hoi = Date.now() + 4000; bq.textContent = '🧘 Chạm lại để bế quan ' + yrs(y); return; } act('việc nên làm: bế quan dưỡng thương'); const ok = beQuanTho(y, 'dưỡng thương'); toast(ok ? '🧘 Đã bế quan dưỡng thương.' : '🧘 Chưa bế quan được ở đây (xem Nhật ký Tự Săn để biết lý do).'); DATA_VER++; for (const l of LIVE) safe(() => l.redraw()); }, 'nut-chinh'); nut.append(bq); });
if (v.tim) nut.append(btn('🔍 Tìm', () => { act('việc nên làm: tìm ' + v.tim[0]); timToi(v.tim[0], v.tim[1]); }, 'nut-nho'));
if (v.slot) { const g = goBtn(ctx, v.slot); if (g) nut.append(g); }
if (v.qt) nut.append(qtBtn(...v.qt));
nut.append(btn('Bỏ qua', () => { if (!CFG.vnBo || CFG.vnBo.sig !== sig) CFG.vnBo = { sig, k: {} }; CFG.vnBo.k[v.k] = 1; saveCfg(); act('việc nên làm: bỏ qua ' + v.k); DATA_VER++; for (const l of LIVE) safe(() => l.redraw()); }, 'nut-nho'));
w.append(nut); out.push(w);
if (v.sl) { const nsl = nhacSaoLuu('dp', 'Tỉ lệ ' + Math.round(dp.tiLe * 100) + '% · sao lưu trước cho chắc nhé', dp.tiLe < 0.6); if (nsl) out.push(nsl); } }
if (nBo) out.push(line('Đã bỏ qua ' + nBo + ' việc nên làm.', btn('↺ Hiện lại', () => { CFG.vnBo = null; saveCfg(); DATA_VER++; for (const l of LIVE) safe(() => l.redraw()); }, 'nut-nho')));
return out; }
function goalBlock(a, ctx, dp, next, maxTho) {
const nv = ctx.run.nhanVat; const NS = cdChay('vn', () => nextStep(ctx, dp, next, maxTho)) || []; safe(() => a.append(...NS)); const VK = NS.vk || '';    const R = C('kernel/realms'); const tmax = R.TIEU_MAX ?? 3;
const major = nv.tieuCanhGioi >= tmax; const target = major ? (next?.ten || 'đại cảnh giới mới') : realmName(nv.canhGioi, nv.tieuCanhGioi + 1);
const cgMax = R.CANH_GIOI_MAX ?? 5; const dinh = nv.canhGioi >= cgMax && major;
const dich = (() => { if (dinh) return null; const t = String(target); if (!major && t === realmName(nv.canhGioi, nv.tieuCanhGioi)) return realmName(nv.canhGioi + 1, 0).replace(/ Sơ kỳ$/, ''); return t; })();
const need = safe(() => R.tuViCan(nv.canhGioi, nv.tieuCanhGioi), null); const con = maxTho ? maxTho - nv.tuoi : null;
const G = []; const add = (ok, muc, t, x, tip) => G.push({ ok, muc: ok ? 'xanh' : muc, t, x, tip });
let yN = 0;
if (need) {
const ok = nv.tuVi >= need; let x = num(nv.tuVi) + ' / ' + num(need) + ' (' + Math.min(100, Math.floor((nv.tuVi / need) * 100)) + '%).';
if (!ok) { const be = C('progress/be_quan'); const prep = safe(() => be.chuanBiBeQuan(ctx, {}), null);
const y = prep ? safe(() => be.retreatYears(ctx, prep, { nextMinorRealm: true, dan: [], danSo: {} })   , null) : null;
if (typeof y === 'number' && y > 0) { yN = y; x += ' Bế quan ngay tại đây: khoảng ' + (y >= (prep.namToiDa || 1e9) ? 'hơn ' : '') + yrs(y) + ' (' + (prep.ten || 'chỗ này') + ', linh khí ' + (prep.linhKhi?.ten || '?') + ', ' + num(prep.tuViNam, 1) + ' tu vi/năm).'; }
else if (prep && prep.chan) x += ' Chỗ này chưa bế quan được: ' + prep.chan + '.'; }
add(ok, 'vang', ok ? 'Tu vi đã đầy' : 'Tích đủ tu vi', x, 'Số tu vi cần lấy từ hàm game. Thời gian bế quan tính bằng đúng hàm của game ở chỗ bạn đang đứng; chỗ linh khí đậm hơn thì nhanh hơn.');
}
const llY = safe(() => fn('progress/lich_luyen', 'namLichLuyenCon')(nv), null);
if (!(nv.tuVi >= need) && typeof llY === 'number' && isFinite(llY) && yN && llY < yN) add(false, 'vang', 'Lịch luyện không đủ', 'Lịch luyện chỉ đủ bế quan ~' + yrs(llY) + ', ít hơn ' + yrs(yN) + ' cần. Ra ngoài đánh trận, đi đường (hoặc bật Tự săn) để tích thêm.', 'Tính bằng hàm namLichLuyenCon của game.');
if (Number(nv.binhCanh) > 0) { const pills = safe(() => C('progress/be_quan').breakItemsDung(ctx), []) || [];
add(false, 'do', 'Đang kẹt bình cảnh', 'Cần đan phá bình cảnh hoặc cơ duyên bên ngoài.' + (pills.length ? ' Trong túi có: ' + pills.map((id) => itemName(ctx, id)).join(', ') + '.' : ' Trong túi chưa có đan hợp.'), 'Đan phá bình cảnh dùng khi bế quan (game tự hỏi).'); }
if (Number(nv.thuongThe) > 0) add(false, 'do', 'Chữa thương trước', 'Đang bị thương (mức ' + nv.thuongThe + '): tu luyện chậm, đột phá dễ hỏng, thua trận dễ mất mạng. Dùng đan trị thương hoặc nghỉ ngơi.', null);
if (dinh && dp && dp.chan) add(false, 'xanh', 'Đã tới đỉnh', String(dp.chan), null);
if (major && dp && !dinh) {
if (dp.chan) add(false, 'do', 'Chưa đột phá được', String(dp.chan), null);
if (typeof dp.tiLe === 'number') { const p = dp.tiLe; const src = (dp.nguon || []).map((g) => g.ten + ' ' + (g.gt >= 0 ? '+' : '') + Math.round(g.gt * 100) + '%').join('\n');
add(p >= 0.6, p >= 0.35 ? 'vang' : 'do', 'Tỉ lệ đột phá ' + Math.round(p * 100) + '%', p >= 0.6 ? 'Đủ cao để thử.' : 'Còn thấp. Nâng bằng: đan đột phá, chỗ linh khí đậm và yên tĩnh, hộ pháp, đạo tâm.', 'Tỉ lệ gồm (số của game):\n' + src); }
if (typeof dp.tiLe === 'number' && dp.tiLe < 1) { const e = nv.canhGioi + 1; const tt = (nv.thuongThe || 0) > 0; const d = e >= 4 || tt ? ([0.1, 0.1, 0.1, 0.1, 0.1, 0.15][e] ?? 0.1) : 0;
const tau = e >= 3 ? Math.max(0, 0.3 - d) : 0; const tut = Math.max(0, 0.6 - Math.max(d, e >= 3 ? 0.3 : 0)); const pc = (x) => Math.round(x * 100) + '%'; const nk = Number(next?.namXungKich) || 0;
const ds = [d ? '☠️ chết ' + pc(d) : null, tau ? '🔥 tẩu hỏa ' + pc(tau) : null, '⬇ tụt cảnh giới / tán tu vi + bị thương ' + pc(tut), '💧 chỉ hao bớt tu vi 40%'].filter(Boolean);
G.push({ ok: true, muc: 'lam', t: 'Nếu thất bại (' + pc(1 - dp.tiLe) + ')', x: ds.join(' · ') + (nk ? ' · mất thêm ' + num(nk) + '–' + num(nk * 3) + ' năm' : ''),
tip: 'Theo luật đột phá của game: thất bại thì rơi vào một trong các mức trên.' + (d ? (tt && e < 4 ? ' Đang mang thương thế nên có thể chết: chữa lành trước khi xung kích.' : ' Từ Nguyên Anh trở lên thất bại có thể chết.') : '') + (e >= 3 ? ' Tẩu hỏa: −5 căn cốt, +5 tâm ma, mất hết tu vi, trọng thương.' : '') + ' Có ma niệm hoặc đạo nghịch thì dễ rơi vào mức nặng hơn. Thua tâm ma thì không bao giờ vào mức nhẹ nhất.' }); }
const dd = dp.danDung || []; const bad = (dp.pillOptions || []).filter((o) => o.reason);
add(dd.length > 0, 'vang', dd.length ? 'Có đan dùng được khi đột phá' : 'Chưa có đan đột phá dùng được', dd.length ? dd.map((id) => itemName(ctx, id)).join(', ') : 'Mua hoặc luyện đan đột phá đúng cảnh giới (vd Trúc Cơ Đan cho Trúc Cơ). Canh ở thẻ Tìm đồ.', bad.length ? 'Đan có nhưng không hợp:\n' + bad.map((o) => itemName(ctx, o.id) + ': ' + o.reason).join('\n') : null);
if (typeof dp.tiLeBiQuay === 'number') add(dp.tiLeBiQuay < 0.25, dp.tiLeBiQuay >= 0.5 ? 'do' : 'vang', 'Bị quấy khi đột phá: ' + Math.round(dp.tiLeBiQuay * 100) + '%', (dp.cho?.ten ? 'Chỗ đang đứng: ' + dp.cho.ten + (dp.cho.linhKhi?.ten ? ', linh khí ' + dp.cho.linhKhi.ten : '') + (dp.cho.doYen ? ', ' + dp.cho.doYen : '') + '. ' : '') + 'Chỗ yên tĩnh, động phủ có người canh thì ít bị quấy.', (dp.cho?.lyDoQuay || []).join('\n') || null);
if (dp.tamMa) add(false, 'vang', 'Tâm ma sẽ gặp: ' + (dp.tamMa.ten || ''), 'Giữ đạo tâm cao, bớt việc ác, dùng đan định tâm nếu có.', null);
const td = (dp.thieuDot || []).filter((t) => t.duoc && Number.isFinite(t.tiLe)); if (td.length) G.push({ ok: true, muc: 'lam', t: 'Thiêu đốt (tùy chọn)', x: td.map((t) => t.nam + ' năm: +' + Math.round(t.tiLe * 100) + '%').join(' · '), tip: 'Lựa chọn có sẵn ở màn đột phá của game. Đổi lấy tỉ lệ cao hơn, cân nhắc thọ còn lại.' });
}
if (nv.obstacle) { const ci = chuongInfo(); if (ci && ci.cach) G.push({ ok: true, muc: 'lam', t: '🪷 Đang mang ' + ci.ten, x: ci.cach, tip: ci.chung || null }); }
if (con !== null) { const nextTho = major && next ? next.thoNguyen : null;
const muc = con < 10 || (yN && yN > con) ? 'tim' : con < 50 ? 'do' : 'xanh';
add(muc === 'xanh', muc, muc === 'xanh' ? 'Thọ còn đủ' : muc === 'tim' ? 'NGUY: thọ không kịp' : 'Thọ sắp cạn', 'Còn ' + yrs(Math.max(0, con)) + (yN && yN > con ? ', ít hơn thời gian bế quan cần. Cần đan tăng thọ, chỗ linh khí đậm hơn, hoặc cơ duyên.' : '.') + (nextTho ? ' Lên ' + next.ten + ' thọ gốc ' + num(nextTho) + ' năm.' : ''), null); }
const box = el('div', S.card + ';border:1.5px solid var(--vien-muc)');
{ const h = el('div', S.h + ';display:flex;align-items:center;gap:6px;flex-wrap:wrap'); const cgDich = dinh ? 5 : dich === target && !major ? nv.canhGioi : nv.canhGioi + 1;
const hh = dinh ? huyHieu('Nhân Gian Chí Tôn', 5, true) : huyHieu(dich, cgDich);
const loe = (dinh ? 6 : nv.canhGioi) ; if (typeof CFG.hhCg === 'number' && loe > CFG.hhCg) hh.classList.add('htt-hh-loe'); if (CFG.hhCg !== loe) { CFG.hhCg = loe; saveCfg(); }
if (dinh) h.append(hh); else { h.append('🎯 Mục tiêu: lên '); h.append(hh); }
box.append(h);
const ng = dinh ? (CG_LA(nv.canhGioi) ? realmName(nv.canhGioi, nv.tieuCanhGioi) + ' · ' + (nghiaCG(ctx, nv.canhGioi) || '') : 'Hóa Thần Đại Viên Mãn · ' + nghiaCG(ctx, 5)) : nghiaCG(ctx, cgDich); if (ng) box.append(el('div', S.sub + ';font-style:italic;margin-top:2px', (dinh ? '' : (REALM_NGAN[cgDich] ? String(dich).replace(/ (Sơ|Trung|Hậu) kỳ$/, '') + ': ' : '')) + ng));
if (!CG_LA(nv.canhGioi)) box.append(changDuong(nv.canhGioi, dinh));
if (!dinh && !major && nv.canhGioi > 0) box.append(el('div', S.sub, nv.canhGioi >= cgMax ? 'Tới ' + realmName(nv.canhGioi, tmax) + ' là Nhân Gian Chí Tôn.' : 'Đại cảnh giới kế: ' + ((next?.ten) || realmName(nv.canhGioi + 1, 0).replace(/ Sơ kỳ$/, '')))); }
const VK_RE = { thuong: /^Chữa thương/, tho: /thọ/i, binh: /bình cảnh/ }[VK]; const todo = G.filter((g) => !g.ok && !(VK_RE && VK_RE.test(g.t))).sort((x, y) => SEV[x.muc] - SEV[y.muc]); const done = G.filter((g) => g.ok && g.muc !== 'lam'); const info = G.filter((g) => g.ok && g.muc === 'lam');
if (!todo.length) box.append(el('div', S.txt + ';color:' + MUC.xanh + ';font-weight:700', dinh ? 'Đã ở đỉnh nhân giới, không còn đột phá.' : major ? 'Đủ điều kiện. Vào Bế quan / Đột phá của game khi sẵn sàng.' : 'Đủ điều kiện, game sẽ cho lên bậc khi tu vi đầy.'));
for (const g of todo) box.append(card((g.muc === 'tim' ? '🟣 ' : g.muc === 'do' ? '🔴 ' : '🟡 ') + g.t, g.x, g.muc, null, null, g.tip));
if (done.length) { const d = el('div', S.txt + ';color:' + MUC.xanh, '✓ Đã ổn: ' + done.map((g) => g.t).join(' · ')); d.setAttribute('data-tip', done.map((g) => g.t + ': ' + g.x + (g.tip ? '\n' + g.tip : '')).join('\n\n')); box.append(d); }
for (const g of info) { const d = el('div', S.sub, 'ⓘ ' + g.t + ': ' + g.x); if (g.tip) d.setAttribute('data-tip', g.tip); box.append(d); }
box.append(el('div', S.sub, 'Màu theo game: 🟢 ổn · 🟡 nên để ý · 🔴 cần làm · 🟣 nguy cấp. Chạm vào dòng để xem chi tiết.'));
if (major && !dinh) box.append(el('div', S.sub + ';font-style:italic', 'Nên lưu tiến trình trước khi đột phá (Cấu hình → Lưu tiến trình), lỡ thất bại còn nạp lại được.'));
a.append(box);
safe(() => tuLuyenFolds(a, ctx, nv, major, next));
}
const fold = (key, title, sub, build, muc) => { const w = el('div', S.card + ';padding:0;gap:0' + (muc ? ';border-left:4px solid ' + MUC[muc] : ''));
const h = el('button', 'display:flex;gap:8px;align-items:center;width:100%;padding:8px 10px;background:none;border:0;cursor:pointer;text-align:left;color:var(--muc);touch-action:manipulation'); h.type = 'button';
const sg = el('span', 'flex:0 0 14px;color:var(--chu-do,#7a1f1a);font-weight:700;' + F(13)); const tb = el('span', 'flex:1;min-width:0;display:grid'); tb.append(el('span', 'font-weight:700;' + F(13), title)); if (sub) tb.append(el('span', S.sub, sub)); h.append(sg, tb);
const body = el('div', 'display:grid;gap:4px;padding:0 10px 9px;min-width:0'); const k = 'f_' + key;
const draw = () => { const on = !!OPEN[k]; sg.textContent = on ? '▾' : '▸'; body.replaceChildren(); body.style.display = on ? 'grid' : 'none'; if (on) { try { build(body); } catch (e) { note(e); body.append(el('div', S.sub, 'Lỗi: ' + (e.message || e))); } } };
h.onclick = () => { OPEN[k] = !OPEN[k]; lsSet('open', OPEN); draw(); }; w.append(h, body); draw(); return w; };
const HE_MAU = { kim: '#c9a227', moc: '#2f7a3a', thuy: '#3a7bd5', hoa: '#c0392b', tho: '#a9772f', loi: '#8a4fc0', bang: '#4aa3c7', phong: '#2f8f6b', am: '#6a5a8a', duong: '#d08a2a' };
const heSpan = (h) => el('span', 'font-weight:700;color:' + (HE_MAU[h] || 'var(--muc)'), HE_TEN[h] || h);
const TC_TEN = { toc_do: 'tốc độ tu', phan_phe: 'phản phệ', kiem_uy_luc: 'uy lực kiếm', the_uy_luc: 'uy lực thể tu', doc_uy_luc: 'uy lực độc', doc_duong: 'độc dưỡng', doc_tang: 'độc tăng', kinh_lo_toi_da: 'số ô kinh mạch', khi_huyet: 'khí huyết', hoan_my_khi_huyet: 'khí huyết hoàn mỹ', han_the: 'hộ thể', ho_the: 'hộ thể', ho_the_nguong: 'ngưỡng hộ thể', ho_the_tran: 'hộ thể trận', than_am: 'thần ấm', dan_tran: 'đan trận', doat_sinh: 'đoạt sinh', ep_am: 'ép âm', ep_bang: 'ép băng', khang_hieu_ung: 'kháng hiệu ứng', khang_doc: 'kháng độc', khang_hoa: 'kháng Hỏa', khang_bang: 'kháng Băng', duoc_khang: 'kháng dược', tho_pham_nhan: 'thọ phàm nhân' };
const tcDacTinh = (dt, heCo) => { const out = []; if (!dt) return out; const pct = (v) => (v >= 0 ? '+' : '') + Math.round(v * 100) + '%';
for (const [k, v] of Object.entries(dt)) {
if (k === 'uy_luc_he' && v && typeof v === 'object') { for (const [h, g] of Object.entries(v)) { const hop = heCo.includes(h); out.push([hop ? '#2f7a3a' : '#9a8f80', pct(g) + ' uy lực ' + (HE_TEN[h] || h) + (hop ? '' : ' (chưa có hệ này)')]); } continue; }
if (k === 'phan_phe') { out.push(['#b8322a', 'phản phệ ' + (v > 1 ? '+' + Math.round((v - 1) * 100) + '%' : pct(v))]); continue; }
if (/^khang_/.test(k) && !TC_TEN[k]) { const h = k.slice(6); out.push(['#2f7a3a', pct(v) + ' kháng ' + (HE_TEN[h] || h)]); continue; }
if (typeof v === 'number') { const bad = k === 'phan_phe'; out.push([bad || v < 0 ? '#b8322a' : '#2f7a3a', pct(v) + ' ' + (TC_TEN[k] || k.replace(/_/g, ' '))]); }
} return out; };
const tongMonGan = (ctx) => { const out = []; const dd = (ctx.run.theGioi && ctx.run.theGioi.dangDien) || [];
for (const e of dd) { if (e.id !== 'world.tong_mon_tuyen_do') continue; const y = travelY(ctx, e.slot); out.push({ ten: e.ten || placeName(ctx, e.slot), y: (typeof y === 'number' ? y : null) }); }
out.sort((a, b) => (a.y == null ? 1e9 : a.y) - (b.y == null ? 1e9 : b.y)); return out.slice(0, 3); };
const buildNav = (ctx) => { const nav = el('div', 'display:flex;flex-wrap:wrap;gap:4px;margin-top:2px');
const go = (gk, ik, lbl) => btn(lbl, () => { act('build→' + gk + '/' + ik); for (const l of [...LIVE]) safe(() => l.open && l.open(gk, ik)); }, 'nut-nho');
nav.append(go('tl', 'km', '→ Kinh mạch'), go('tim', 'tk', '→ Tìm công pháp'), go('tl', 'mt', '→ Đột phá'));
if (!ownSect(ctx)) nav.append(go('th', 'tm', '→ Tông môn')); return nav; };
const buildCard = (ctx) => section('nv_build', '🧬 Build hợp tư chất', (b) => {
const nv = ctx && ctx.run && ctx.run.nhanVat;
if (!nv || !nv.linhCan || !nv.theChat) { b.append(el('div', S.sub, 'Vào kiếp rồi mình gợi ý build theo tư chất của bạn 🐾')); return; }
const heCo = nv.linhCan.he || []; const lcDef = safe(() => ctx.content.linhCan.get('linh_can.' + nv.linhCan.pham), null); const tcDef = safe(() => ctx.content.theChat.get(nv.theChat), null);
const tz = el('div', S.card);
{ const l1 = el('div', 'font-size:13px'); l1.append(el('b', null, 'Linh căn: '), document.createTextNode(((lcDef && lcDef.ten) || nv.linhCan.pham || '?') + ' — ')); heCo.forEach((h, i) => { if (i) l1.append(document.createTextNode(' · ')); l1.append(heSpan(h)); }); if (!heCo.length) l1.append(document.createTextNode('vô hệ')); tz.append(l1); }
if (tcDef) { const l2 = el('div', 'font-size:13px;margin-top:2px'); l2.append(el('b', null, 'Thể chất: '), document.createTextNode((tcDef.ten || '') + ' — ')); const seg = tcDacTinh(tcDef.dac_tinh, heCo); if (!seg.length) l2.append(el('span', 'color:#9a8f80', 'bình thường')); seg.forEach((s, i) => { if (i) l2.append(el('span', 'color:#9a8f80', ' · ')); l2.append(el('span', 'color:' + s[0], s[1])); }); tz.append(l2); }
b.append(tz);
const g = el('div', S.card); g.append(el('div', 'font-weight:700;color:var(--muc);margin-bottom:2px', '👉 Nên build'));
{ const d = el('div', 'font-size:13px'); d.append(document.createTextNode('• Theo hệ ')); heCo.forEach((h, i) => { if (i) d.append(document.createTextNode(' / ')); d.append(heSpan(h)); }); d.append(document.createTextNode(heCo.length > 1 ? ' — chọn một bộ công pháp mạnh nhất bạn có, đừng ôm hết cho loãng.' : heCo.length ? ' — chọn công pháp cùng hệ.' : ' — vô linh căn: cần công pháp mới vào Luyện Khí được.')); g.append(d); }
g.append(el('div', 'font-size:13px', '• Kinh mạch: đặt món lên ô đúng màu hệ, nối thông về đan điền.'));
const tui = nv.tuiDo || {}; const fits = Object.keys(tui).filter((id) => tui[id] > 0).map((id) => ctx.content.items.get(id)).filter((it) => it && hopToi(ctx, it)).sort((x, y) => (y.pham_cap || 0) - (x.pham_cap || 0));
if (fits.length) { const it0 = fits.find((it) => it.loai === 'cong_phap') || fits[0]; g.append(el('div', 'font-size:13px', '• Đang có ' + it0.ten + ' hợp bạn — đặt lên kinh mạch.')); }
else g.append(el('div', 'font-size:13px;color:#9a8f80', '• Chưa có công pháp hợp hệ trong túi — xem mục Tìm.'));
const pp = tcDef && tcDef.dac_tinh && tcDef.dac_tinh.phan_phe; if (typeof pp === 'number' && pp > 1) g.append(el('div', 'font-size:13px;color:#b8322a', '• Tránh công pháp tà / ma đạo — thể chất phản phệ nặng.'));
b.append(g);
if (!ownSect(ctx)) { const tms = tongMonGan(ctx); const tb = el('div', S.card); tb.append(el('div', 'font-weight:700;color:var(--muc);margin-bottom:2px', '🏯 Tông môn đang mở tuyển'));
if (tms.length) { for (const t of tms) tb.append(el('div', 'font-size:13px', '• ' + t.ten + (t.y !== null ? ' · ' + (t.y === 0 ? 'tại đây' : 'đi ' + yrs(t.y)) : ''))); tb.append(el('div', S.sub, 'Gần nhất lên đầu. Game không ghi tông theo tư chất, nên chọn theo đường gần và kịp kỳ tuyển.')); }
else tb.append(el('div', S.sub, 'Chưa thấy tông mở tuyển gần bạn. Để ý tin tuyển đồ trong Hộp tin.'));
b.append(tb); }
b.append(buildNav(ctx));
b.append(el('div', S.sub + ';margin-top:4px', 'Gợi ý theo tư chất và cảnh giới hiện tại — không phải luật. Tu sao hợp bạn là được 🐾'));
}, true);
const HANG = { k: '', ds: null, busy: false, nam: 0, cb: [], ves: new Set() };
const HANG_TEN = [['Vô Danh Tiểu Tốt', 'Còn vô danh giữa thiên hạ. Tu tiếp để leo lên.'], ['Tu Sĩ Có Tiếng', 'Đã có chút danh tiếng, đứng trong 60% mạnh nhất.'], ['Danh Chấn Một Vùng', 'Tên tuổi vang một vùng, trong 30% mạnh nhất.'], ['Nhất Phương Bá Chủ', 'Một phương xưng bá, trong 10% mạnh nhất.'], ['Đỉnh Phong Cường Giả', 'Đứng trên đỉnh, trong 1% mạnh nhất thiên hạ.'], ['Thiên Hạ Đệ Nhất', 'Vô địch nhân giới: không tu sĩ nào còn sống mạnh hơn bạn.']];
const clBen = (c, tp) => { if (!c) return 0; const hp = (Number(c.khiHuyetToiDa) || 0) + (Number(c.hoThe) || 0); const uy = Math.max(1, ...(c.chieu || []).map((x) => Number(x && x.uy) || 0)); const dmg = Math.max(Number(c.spellPower) || 0, Number(c.bodyPower) || 0) * uy; return Math.round(Math.sqrt(Math.max(0, hp * dmg)) * (1 + (tp || 0))); };
const clToi = (ctx) => { const nv = ctx.run.nhanVat; const c = fn('combat/setup', 'taoBenTa')(nv, ctx.content); const SL = C('familiar/slots'); const tp = (safe(() => SL.fieldFamiliars(nv, ctx.content).field, null) || []).reduce((t, f) => t + (safe(() => SL.familiarPowerOf(nv, ctx.content, f).power, 0) || 0), 0); return clBen(c, tp); };
const clNpc = (ctx2, id) => { const def = fn('character/npc', 'timDich')(ctx2, id); if (!def) return 0; const b = fn('combat/enemyBuild', 'enemyBuildFor')(ctx2, { enemyId: id, enemyBuilds: {} }, def, 'leader', 'thuong'); const c = fn('combat/setup', 'taoBenDich')(def, ctx2.content, { muc: 'thuong' }, false, b);
const n = ctx2.run.npc[id]; const FP = fn('familiar/familiar', 'familiarPower'); const tp = (n && n.familiars || []).reduce((t, f) => t + (f && !f.chet ? (safe(() => FP(f).power, 0) || 0) : 0), 0); return clBen(c, tp); };
function hangTinh(ctx, cb) { const cgT = ctx.run.nhanVat.canhGioi | 0; const k = seedKey() + '|' + Math.floor(ctx.run.nam / 5) + '|' + cgT; if (HANG.k === k && HANG.ds) { cb(); return; } HANG.cb.push(cb); if (HANG.busy) return; HANG.busy = true;
const goc = ctx.run.npc || {}; const ban = {}; const npc = new Proxy(goc, { get(t, q) { const v = t[q]; if (!v || typeof v !== 'object' || typeof q !== 'string') return v; if (!ban[q]) ban[q] = safe(() => structuredClone(v), null) || { ...v }; return ban[q]; } });
const ctx2 = { ...ctx, run: { ...ctx.run, npc } }; const ids = Object.keys(goc).filter((id) => { const n = goc[id]; return n && n.song !== false && typeof n.canhGioi === 'number'; }); const ds = []; let i = 0;
const buoc = () => { const t0 = performance.now(); try { while (i < ids.length && performance.now() - t0 < 8) { const id = ids[i++]; const n = goc[id]; const d = (n.canhGioi | 0) - cgT; const cl = d <= -2 ? -1 : d >= 2 ? 1e15 + n.canhGioi * 1e3 + (n.tieuCanhGioi || 0) : safe(() => clNpc(ctx2, id), 0);    ds.push({ id, cl, ten: n.ten, cg: n.canhGioi, tcg: n.tieuCanhGioi || 0 }); for (const q of Object.keys(ban)) delete ban[q]; } } catch (e) { note(e); i = ids.length; }
if (i < ids.length) { setTimeout(buoc, 30); return; } HANG.ds = ds.sort((a, b) => b.cl - a.cl); HANG.k = k; HANG.nam = ctx.run.nam; HANG.busy = false; const L = HANG.cb.splice(0); for (const f of new Set([...L, ...HANG.ves])) safe(f); };
setTimeout(buoc, 50); }
const HANG_LOI = [['Giang hồ chưa ai nhắc tên ngươi. Người qua đường chỉ thấy một tu sĩ áo vải, chẳng ai ngoái lại.', 'Hạt bụi hôm nay, ngày sau có thể thành núi.'], ['Trà quán ven đường bắt đầu có người nhắc tên ngươi, nửa tin nửa ngờ.', 'Tán tu gặp mặt đã chắp tay gọi một tiếng đạo hữu.'], ['Một vùng sơn thủy đều biết danh hào ngươi, yêu thú nghe hơi đã lánh xa.', 'Tông môn quanh đây gửi thiếp mời, trưởng lão cũng phải nể ba phần.'], ['Một phương xưng bá, lời ngươi nói ra như đinh đóng cột.', 'Kẻ thù nghe tên thì đổi đường, đệ tử các tông tranh nhau xin bái kiến.'], ['Đứng trên mây nhìn xuống, thiên hạ chẳng mấy ai đáng để ngươi rút kiếm.', 'Mỗi lần ngươi xuất quan, linh khí trăm dặm đều chấn động.'], ['Nhân giới không còn đối thủ. Một kiếm vung lên, trời đất cũng phải nhường đường.', 'Sử sách đời sau sẽ chép: thời ấy, thiên hạ chỉ có một người.']];
const HANG_NGUONG = [1, 0.6, 0.3, 0.1, 0.01];
const hangChip = (ctx, hop) => { const row = el('div', 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin:1px 0 0'); const s0 = el('span', 'cursor:pointer'); s0.setAttribute('role', 'button');
const nam0 = el('span', S.sub); const lm = btn('🔄', () => { if (HANG.busy) return; HANG.k = ''; s0.textContent = '🏆 Đang xếp hạng…'; act('làm mới xếp hạng'); hangTinh(ctxNow() || ctx, ve); }, 'nut-nho'); lm.title = 'Tính lại hạng'; lm.setAttribute('aria-label', 'Tính lại hạng'); lm.style.cssText += ';min-height:26px;min-width:32px;padding:1px 6px';
row.append(s0, nam0, lm);
const chiTiet = el('div', 'display:none;gap:4px;margin-top:4px;padding:8px 10px;border-radius:8px;border:1px solid var(--vien-muc);background:var(--nen-hud)'); let kq = null;
const dong = () => !safe(() => cheDoNhe(), false);
const hien = (h, loe) => { kq = h; s0.className = 'htt-xh htt-hg' + h.bac + (dong() ? ' htt-xh-dong' : '') + (loe ? ' htt-hh-loe' : ''); s0.textContent = '🏆 Hạng ' + num(h.hg) + '/' + num(h.tong) + (h.ngang ? ' (đồng hạng ' + (h.ngang + 1) + ')' : '') + ' · ' + HANG_TEN[h.bac][0]; nam0.textContent = 'năm ' + Math.floor(h.nam); lm.style.display = '';
const L = HANG_LOI[h.bac]; const can = h.bac < 5 ? (h.bac === 4 ? h.hon : Math.max(1, h.hon - (Math.ceil(HANG_NGUONG[h.bac + 1] * h.tong) - 1))) : 0;
chiTiet.replaceChildren(el('div', 'font-weight:700;font-family:Georgia,serif;' + F(14), HANG_TEN[h.bac][0]), el('div', 'font-style:italic;line-height:1.45;' + F(12.5), '「' + L[0] + '」'), el('div', 'font-style:italic;line-height:1.45;opacity:.85;' + F(12.5), L[1]),
el('div', F(12.5), HANG_TEN[h.bac][1]),
el('div', F(12.5), 'Mạnh hơn bạn: ' + num(h.hon) + ' · ngang (±1%): ' + num(h.ngang) + ' · yếu hơn: ' + num(Math.max(0, h.n - h.hon - h.ngang)) + ' · trong ' + num(h.n) + ' tu sĩ còn sống.'),
h.nhat ? el('div', F(12.5), (h.hg === 1 ? 'Người mạnh nhất sau bạn: ' : 'Người mạnh nhất: ') + h.nhat) : null,
h.bac < 5 ? el('div', F(12.5) + ';color:var(--chu-do,#7a1f1a)', '▲ Vượt thêm ' + num(can) + ' tu sĩ nữa là lên ' + HANG_TEN[h.bac + 1][0] + '.') : null,
el('div', S.sub, 'Tính năm ' + Math.floor(h.nam) + '. Chạm 🔄 để tính lại sau khi lên cảnh giới, đổi đồ hay thêm linh thú. Xếp theo chỉ số trận của game: (khí huyết + hộ thể) × sức đánh của chiêu mạnh nhất, nhân thêm linh thú theo bên. Ai chênh từ 2 đại cảnh giới thì xếp theo cảnh giới. Trận thật còn tùy khắc hệ, chiêu và may rủi.')); };
s0.onclick = (e) => { e.stopPropagation(); if (!kq) { if (!HANG.busy) { s0.textContent = '🏆 Đang xếp hạng…'; act('xếp hạng'); hangTinh(ctx, ve); } return; } const mo = chiTiet.style.display === 'none'; chiTiet.style.display = mo ? 'grid' : 'none'; act('xem xếp hạng'); };
const ve = () => { if (!s0.isConnected) { HANG.ves.delete(ve); return; } const c2 = ctxNow() || ctx; const me = safe(() => clToi(c2), 0); const ds = HANG.ds || []; if (!me || !ds.length) { s0.textContent = '🏆 Chưa xếp hạng được'; return; }
const hon = ds.filter((x) => x.cl > me * 1.01).length; const ngang = ds.filter((x) => Math.abs(x.cl - me) <= me * 0.01).length; const tong = ds.length + 1; const hg = hon + 1; const p = hon / tong;
const bac = hg === 1 ? 5 : p < 0.01 ? 4 : p < 0.1 ? 3 : p < 0.3 ? 2 : p < 0.6 ? 1 : 0;
const nhat = ds.find((x) => x.cl <= me * 1.01 ? hg === 1 : true); const x1 = hg === 1 ? ds[0] : nhat; const ten1 = x1 ? (x1.ten || '?') + ' · ' + (safe(() => realmName(x1.cg, x1.tcg), '') || '') : '';
const cu = CFG.hang && CFG.hang.k === seedKey() ? CFG.hang : null; const h = { k: seedKey(), hg, tong, ngang, bac, hon, n: ds.length, nam: HANG.nam || c2.run.nam, nhat: ten1 };
CFG.hang = h; saveCfg(); hien(h, !!cu && bac > cu.bac); };
HANG.ves.add(ve);
const cu = CFG.hang && CFG.hang.k === seedKey() ? CFG.hang : null;
s0.className = 'htt-xh htt-hg0'; lm.style.display = 'none'; if (cu) hien(cu); else s0.textContent = '🏆 Xem hạng'; if (HANG.busy) s0.textContent = '🏆 Đang xếp hạng…';
return { chip: row, chiTiet }; };
const patchFn = (m, ten) => safe(() => { const P = globalThis.__tuTienPatch && globalThis.__tuTienPatch[m]; const f = P ? P[1]()[P[0].split(',').indexOf(ten)] : null; return typeof f === 'function' ? f : null; }, null);
const anhNV = (ctx) => safe(() => { const f = patchFn('hud/art/combatArt', 'playerPortrait'); if (!f) return null; const nv = ctx.run.nhanVat; const ps = patchFn('core/character/playerSchool', 'playerSchools');
return f(nv.canhGioi, nv.gioiTinh, fn('character/path', 'styleOf')(nv), { school: ps ? safe(() => ps({ run: ctx.run, content: ctx.content }).combat, undefined) : undefined, he: nv.linhCan && nv.linhCan.he }) || null; }, null);
const nvDau = (ctx) => { const r = ctx.run; const nv = r.nhanVat; const c = el('div', S.card + ';display:flex;gap:10px;align-items:center'); let HG = null;
const cgN = Math.max(0, Math.min(5, nv.canhGioi | 0)); const tmaxN = safe(() => C('kernel/realms').TIEU_MAX, 3) ?? 3; const dinhN = (nv.canhGioi | 0) >= (safe(() => C('kernel/realms').CANH_GIOI_MAX, 5) ?? 5) && nv.tieuCanhGioi >= tmaxN;
const w = el('span', 'flex:0 0 64px;width:64px;height:64px;border-radius:8px;overflow:hidden;border:2px solid ' + REALM_MAU[cgN] + ';box-shadow:0 0 0 1px ' + (dinhN ? '#e8b93a' : 'transparent') + ';background:var(--nen-hud);display:grid;place-items:center;font-weight:700;color:var(--chu-do,#7a1f1a);' + F(26), String(nv.ten || '?').trim().slice(0, 1));
const u = anhNV(ctx) || safe(() => TT.assets.npcFace('nguoi_choi.' + r.seed, nv.gioiTinh, Math.max(16, Math.floor(r.nam - (nv.namSinh ?? r.nam - 20)))), null);
if (u) { const im = el('img', 'width:100%;height:100%;object-fit:cover;object-position:top'); im.alt = ''; im.decoding = 'async'; im.draggable = false; im.onload = () => { if (w.firstChild && w.firstChild.nodeType === 3) w.firstChild.remove(); }; im.onerror = () => im.remove(); im.src = u; w.append(im); }
const tc = safe(() => ctx.content.theChat.get(nv.theChat)?.ten, null); const lc = nv.linhCan ? (({ thien: 'Thiên', dia: 'Địa', huyen: 'Huyền', hoang: 'Hoàng', pham: 'Phàm', tap: 'Tạp' })[nv.linhCan.pham] || nv.linhCan.pham || '') + ' linh căn ' + (nv.linhCan.he || []).map((h) => ({ kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ' })[h] || h).join('·') : null;
const t = el('div', 'display:grid;gap:1px;min-width:0'); t.append(el('div', 'font-weight:700;color:var(--muc);' + F(15), nv.ten || 'Đạo hữu'), (() => { const d = el('div', 'display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin:2px 0'); const hh = huyHieu(safe(() => realmName(nv.canhGioi, nv.tieuCanhGioi), '') || '', cgN); hh.style.fontSize = '13px'; d.append(hh);
if (dinhN) { const ct = huyHieu('Nhân Gian Chí Tôn', 5, true); ct.style.fontSize = '11.5px'; d.append(ct); }
if (!cdTat('hang')) safe(() => { HG = hangChip(ctx, c); });
const k = dinhN ? 6 : cgN; if (typeof CFG.hhCgNv === 'number' && k > CFG.hhCgNv) hh.classList.add('htt-hh-loe'); if (CFG.hhCgNv !== k) { CFG.hhCgNv = k; saveCfg(); } return d; })(), el('div', S.sub, [tc, lc].filter(Boolean).join(' · ')));
if (HG) t.insertBefore(HG.chip, t.children[2] || null);
const o0 = el('div', 'display:grid;gap:4px'); const top = el('div', 'display:flex;gap:10px;align-items:center'); top.append(w, t); c.style.display = 'block'; o0.append(top); if (HG) o0.append(HG.chiTiet); if (!CG_LA(nv.canhGioi)) o0.append(changDuong(cgN, dinhN)); c.append(o0); return c; };
const npcPic = (ctx, id, n, size) => { size = size || 40; const nam = ctx.run.nam; const ap = C('character/appearance'); const dead = n.song === false;
const w = el('span', 'flex:0 0 ' + size + 'px;width:' + size + 'px;height:' + size + 'px;border-radius:6px;overflow:hidden;border:1px solid var(--vien-muc);background:var(--nen-hud);display:grid;place-items:center;' + F(18), DP_ICON[n.danhPhan] || '🙂');
const u = safe(() => { const age = Math.floor((dead ? (n.namMat ?? nam) : nam) - n.namSinh); const key = ap.npcFaceKey ? ap.npcFaceKey(id, n) : (n.faceKey ?? id);
return TT.assets.npcFace(key, n.gioiTinh, ap.npcFaceAge ? ap.npcFaceAge(n, age) : age, n.danhPhan, ap.npcFaceGroup ? ap.npcFaceGroup(n, age) : n.faceGroup); }, null);
if (u) { const im = el('img', 'width:100%;height:100%;object-fit:cover;object-position:top' + (dead ? ';filter:grayscale(1);opacity:.6' : '')); im.alt = ''; im.decoding = 'async'; im.loading = 'lazy'; im.draggable = false;
im.onload = () => { if (w.firstChild && w.firstChild.nodeType === 3) w.firstChild.remove(); }; im.onerror = () => im.remove(); im.src = u; w.append(im); } return w; };
const DEATH_RISK = { easy: 0.5, normal: 1, hardcore: 1.5, oneLife: 2 };
const duDoanDotPha = (ctx, nv, dp) => { if (!dp || typeof dp.tiLe !== 'number') return null; const B = C('balance/breakthrough') || {};
const t = nv.canhGioi + 1; const injured = Number(nv.thuongThe) > 0; const risk = DEATH_RISK[ctx.run.difficulty] ?? 1;
const DB = B.FAIL_DEATH_BELOW || [0.1, 0.1, 0.1, 0.1, 0.1, 0.15]; const FIRE = B.FAIL_FIRE_BELOW ?? 0.3; const BACK = B.FAIL_SETBACK_BELOW ?? 0.6; const KEEP = B.FAIL_KEEP_TU_VI ?? 0.8;
const dT = (t >= 4 || injured) ? Math.min(1, (DB[t] ?? DB[DB.length - 1]) * risk) : 0; const fT = t >= 3 ? FIRE : 0;
const pChet = dT; const pTau = Math.max(0, fT - dT); const pLui = Math.max(0, BACK - Math.max(dT, fT)); const pNhe = Math.max(0, 1 - Math.max(BACK, dT));
const f = 1 - dp.tiLe; return { thanh: dp.tiLe, chet: f * pChet, tau: f * pTau, lui: f * pLui, nhe: f * pNhe, keep: KEEP, t, injured, risk }; };
const PHAM_DP = { ha: 'Hạ', trung: 'Trung', thuong: 'Thượng', hoan_my: 'Hoàn mỹ' };
const itemsBy = (ctx, test) => [...ctx.content.items.values()].filter((it) => safe(() => test(it, JSON.stringify(it.dung || '')), false)).sort((p, q) => (p.pham_cap ?? 0) - (q.pham_cap ?? 0) || (p.gia || 0) - (q.gia || 0));
const itemLines = (b, ctx, list, extra) => { const tui = ctx.run.nhanVat.tuiDo || {};
if (!SHOP.idx && !SHOP.busy) safe(() => buildShopIndex(ctx));
if (!list.length) { b.append(el('div', S.sub, 'Dữ liệu game không có món nào loại này.')); return; }
for (const it of list) { const have = tui[it.id] || 0; const wb = whereBuyText(ctx, it.id);
const l = line((have ? '✓ ' : '· ') + it.ten + (PHAM[it.pham_cap] ? ' (' + PHAM[it.pham_cap] + ' phẩm)' : '') + (extra ? ' · ' + extra(it) : '') + ' · có ' + have, null, have ? MUC.xanh : null);
l.setAttribute('data-tip', it.ten + (it.mo_ta ? ': ' + it.mo_ta : '') + '\n' + (wb ? 'Đang bày bán: ' + wb.slice(2) + '.\n' : (SHOP.busy ? 'Đang dò kệ các tiệm…\n' : 'Chưa thấy tiệm đã khám phá nào đang bày bán.\n')) + GRADE_RULE(it)); b.append(l);
if (wb && !have) { const wn = whereBuyNode(ctx, it.id, 1); if (wn) { wn.style.paddingLeft = '14px'; b.append(wn); } }
} };
const PHAM_BAC = ['ha', 'trung', 'thuong', 'hoan_my'];
const phamGoiY = (ctx, nv) => { const B = C('balance/breakthrough'); const cg = nv.canhGioi | 0; const GR = B.GRADE_REALMS || [2, 3, 4, 5];
const cur = (nv.phamChat || {})[cg]; if (!GR.includes(cg) || !cur || cur === 'hoan_my') return null; const bac = PHAM_BAC.indexOf(cur); const g = G(); const tui = nv.tuiDo || {};
const cap = Number(B.NURTURE_CAP ?? 2); const dpOf = (it) => (it.dung || []).find((x) => x && x.duong_pham)?.duong_pham;
const nb = safe(() => fn('progress/grade', 'nurtureBlockReason')(nv, cg), 'x');
const duong = bac < cap && !nb ? itemsBy(ctx, (it) => { const x = dpOf(it); return x && x.canh_gioi === cg; }) : [];
const tab = safe(() => g.breakthroughTabs?.().trungKet, null); const base = safe(() => g.prepareReforge({ dan: [] }), null);
let tot = null; if (base && !base.chan) { const ds = (base.danDung || []).slice(0, 8); const thu = [[]]; for (let i = 0; i < ds.length; i++) { thu.push([ds[i]]); for (let j = i + 1; j < ds.length; j++) thu.push([ds[i], ds[j]]); }
const diem = (pr) => { const pb = pr.phanBo || []; const x = (k) => pb.find((y) => y.pham === k)?.xs || 0; return [x('hoan_my'), pb.reduce((t, y) => t + PHAM_BAC.indexOf(y.pham) * y.xs, 0)]; };
for (const dan of thu) { const pr = safe(() => (dan.length ? g.prepareReforge({ dan }) : base), null); if (!pr || pr.chan) continue; const d = diem(pr);
if (!tot || d[0] > tot.d[0] + 1e-9 || (Math.abs(d[0] - tot.d[0]) < 1e-9 && d[1] > tot.d[1])) tot = { dan, pr, d }; } }
const danMua = itemsBy(ctx, (it) => (it.dot_pha?.pham || 0) > 0 && (it.dot_pha.canh_gioi_toi_da === undefined || it.dot_pha.canh_gioi_toi_da >= cg) && !tui[it.id]).sort((p, q) => (q.dot_pha.pham || 0) - (p.dot_pha.pham || 0)).slice(0, 3);
return { cg, cur, bac, cap, nb, duong, tab, base, tot, danMua }; };
function phamCard(a, ctx, nv) {
if (CFG.nhacPham === false) return; const x = safe(() => phamGoiY(ctx, nv), null); if (!x) return; const R = C('kernel/realms'); const tenCg = (R.CANH_GIOI || [])[x.cg]?.ten || 'Cảnh giới ' + x.cg; const tui = nv.tuiDo || {};
const pct = (v) => (v > 0 && v < 0.01 ? '<1' : Math.round(v * 100)) + '%';
const c = card('💎 Nâng phẩm ' + tenCg + ': đang ' + PHAM_DP[x.cur] + ', lên Hoàn mỹ được', 'Phẩm càng cao, đột phá càng đả thông nhiều kinh mạch; Hoàn mỹ thêm huyệt. Game cho 2 cách, chỉ áp cho cảnh giới đang ở:', 'vang');
c.append(nhomT('① Dưỡng phẩm (an toàn, tối đa ' + PHAM_DP[PHAM_BAC[x.cap]] + ')'));
if (x.bac >= x.cap) c.append(el('div', S.sub, 'Đã ' + PHAM_DP[x.cur] + ': dưỡng phẩm chỉ tới ' + PHAM_DP[PHAM_BAC[x.cap]] + ', muốn Hoàn mỹ phải trùng kết.'));
else if (x.nb) c.append(el('div', S.sub, 'Không dưỡng được: ' + x.nb + '.'));
else if (!x.duong.length) c.append(el('div', S.sub, 'Dữ liệu game không có đan dưỡng phẩm cho ' + tenCg + '.'));
else for (const it of x.duong.slice(0, 3)) { const co = Math.floor(tui[it.id] || 0); c.append(line((co ? '✓ ' : '· ') + it.ten + (co ? ' · có ' + co + ': dùng ở túi đồ của game' : ''), null, co ? MUC.xanh : null)); if (!co) { const w = whereBuyNode(ctx, it.id, 2); if (w) { w.style.paddingLeft = '14px'; c.append(w); } else c.append(el('div', S.sub + ';padding-left:14px', 'Chưa thấy tiệm đã khám phá nào bán.')); } }
c.append(nhomT('② Trùng kết (phá đi kết lại, có rủi ro)'));
const chan = x.tab?.chan || x.base?.chan; if (!x.base || chan) c.append(el('div', S.sub, 'Lúc này chưa trùng kết được' + (chan ? ': ' + chan : '') + '.'));
else { const t = x.tot || { dan: [], pr: x.base }; const pr = t.pr;
c.append(el('div', S.txt, (t.dan.length ? 'Tổ hợp đan tốt nhất trong túi: ' + t.dan.map((id) => itemName(ctx, id)).join(' + ') : 'Không có đan phẩm chất trong túi') + ' · tốn ' + yrs(pr.nam || 0) + ' · tu vi về Sơ kỳ.'));
c.append(el('div', S.txt + ';font-weight:700', 'Ra: ' + (pr.phanBo || []).filter((y) => y.xs > 0).map((y) => PHAM_DP[y.pham] + ' ' + pct(y.xs)).join(' · ')));
if (pr.tauHoa > 0) c.append(line('⚠ Tẩu hỏa ' + pct(pr.tauHoa) + ' (ra Hạ, tổn căn cơ)' + (pr.chet > 0 ? ' · trong đó chết ' + pct(pr.chet) : ''), null, pr.chet > 0 ? MUC.tim : MUC.do));
const hmy = (pr.phanBo || []).find((y) => y.pham === 'hoan_my')?.xs || 0; const tutHon = (pr.phanBo || []).filter((y) => PHAM_BAC.indexOf(y.pham) < x.bac).reduce((s0, y) => s0 + y.xs, 0);
c.append(el('div', S.sub, pr.chet > 0 && hmy >= 0.5 ? 'Cân nhắc: Hoàn mỹ ' + pct(hmy) + ' nhưng có thể chết ' + pct(pr.chet) + '. Sao lưu kiếp trước khi thử.' : hmy >= 0.5 && tutHon < 0.2 ? 'Đáng thử: nhiều khả năng lên Hoàn mỹ.' : tutHon >= 0.3 ? 'Chưa nên: dễ ra thấp hơn phẩm đang có (' + pct(tutHon) + '). Kiếm thêm đan phẩm chất trước.' : 'Cân nhắc: có may rủi, nên Sao lưu kiếp trước.'));
if (x.danMua.length) { c.append(el('div', S.sub, 'Đan phẩm chất nên kiếm thêm (game kiểm lại có hợp không khi trùng kết):')); for (const it of x.danMua) { c.append(line('· ' + it.ten + ' · +' + it.dot_pha.pham + ' phẩm')); const w = whereBuyNode(ctx, it.id, 1); if (w) { w.style.paddingLeft = '14px'; c.append(w); } } }
if (typeof G().dotPha === 'function') c.append(row(btn('▶ Mở màn trùng kết của game', () => { act('mở trùng kết'); WIN.close(); safe(() => G().dotPha('trung_ket')); }, 'nut-chinh'), btn('💾 Sao lưu kiếp trước', async () => { const ok = await saoLuu('tay'); toast(ok ? 'Đã sao lưu kiếp.' : 'Chưa sao lưu được.'); }, 'nut-phu'))); }
c.append(row(btn('🔕 Không nhắc nữa', () => { CFG.nhacPham = false; saveCfg(); act('tắt nhắc phẩm'); toast('Đã tắt. Bật lại ở mục 💎 Phẩm chất đột phá bên dưới.'); WIN.close(); }, 'nut-nho')));
c.append(el('div', S.sub, 'Mod chỉ tính và gợi ý, không tự trùng kết. Số % lấy đúng hàm của game (prepareReforge), có may rủi.')); a.append(c); }
function tuLuyenFolds(a, ctx, nv, major, next) {
safe(() => phamCard(a, ctx, nv));
const g = G(); const cg1 = nv.canhGioi + 1; const R = C('kernel/realms');
const top = dinhNG(nv); const dp = major && !top ? safe(() => g.chuanBiDotPha({ dan: [], thieuDot: 0 }), null) : null;
a.append(nhomT('Cẩm nang tu luyện (chạm ▸ để mở)'));
const cs = nv.chiSo || {}; const tm = Number(cs.tam_ma) || 0; const nghiep = Math.min(Number(nv.karmaDemon) || 0, tm);
const pct = (x) => (x * 100 < 1 && x > 0 ? '<1' : Math.round(x * 100)) + '%';
const dd = duDoanDotPha(ctx, nv, dp);
if (dd && dd.thanh < 0.7 && !(CFG.goiYDaBo || {})['km_dp|' + seedKey() + '|' + nv.canhGioi]) a.append(goiY('km_dp|' + seedKey() + '|' + nv.canhGioi, card(null, '⚠ Tỉ lệ đột phá đang ' + pct(dd.thanh) + '. Xếp kinh mạch kiểu Đột phá (dồn đột phá, kháng tâm ma) có thể tăng thêm.', 'vang'), btn('Mở Kinh mạch', () => { CFG.kmMuc = 'dotpha'; saveCfg(); act('lộ trình → kinh mạch đột phá'); for (const l of [...LIVE]) safe(() => l.open && l.open('tl', 'km')); }, 'nut-nho')));
a.append(fold('dudoan', '🔮 Dự đoán đột phá (giả định)', dd ? 'Thành ' + pct(dd.thanh) + (dd.chet > 0 ? ' · có thể chết ' + pct(dd.chet) : '') + (dd.tau > 0 ? ' · tẩu hỏa ' + pct(dd.tau) : '') : top ? 'Đỉnh nhân giới, không còn đột phá' : 'Có khi tới lúc đột phá đại cảnh giới', (b) => {
if (!dd) { b.append(el('div', S.sub, top ? 'Đã đạt Nhân Gian Chí Tôn. Bản game hiện tại chưa mở cảnh giới cao hơn nên không còn đột phá.' : 'Chỉ tính được khi đang ở Đại viên mãn, sắp đột phá đại cảnh giới.')); return; }
const L2 = (t, x, m) => { const l = line(t + ': ' + pct(x), null, m ? MUC[m] : null); if (m === 'tim' || m === 'do') l.style.fontWeight = '700'; b.append(l); };
L2('✓ Thành công', dd.thanh, 'xanh'); L2('Thất bại nhẹ (giữ ' + Math.round(dd.keep * 100) + '% tu vi)', dd.nhe); L2('Thất bại: tán tu vi hoặc tụt bậc nhỏ, bị thương, tắc 1 đoạn kinh mạch', dd.lui, 'vang');
if (dd.t >= 3) L2('Tẩu hỏa nhập ma: −5 căn cốt, tu vi về 0, trọng thương, tổn kinh mạch', dd.tau, 'do');
L2('Thân tử đạo tiêu (chết)', dd.chet, dd.chet > 0 ? 'tim' : null);
b.append(el('div', S.sub, 'Theo công thức thất bại của game: thất bại thì tung một số ngẫu nhiên; dưới ' + Math.round((C('balance/breakthrough')?.FAIL_FIRE_BELOW ?? 0.3) * 100) + '% là tẩu hỏa (khi lên ' + ((C('kernel/realms').CANH_GIOI || [])[3]?.ten || '') + ' trở lên), dưới ' + Math.round((C('balance/breakthrough')?.FAIL_SETBACK_BELOW ?? 0.6) * 100) + '% là tụt. Có thể chết khi lên ' + ((C('kernel/realms').CANH_GIOI || [])[4]?.ten || '') + ' trở lên hoặc khi đang bị thương; độ khó ' + ({ easy: 'Thuận Thiên', normal: 'Trung Đạo', hardcore: 'Nghịch Thiên' }[ctx.run.difficulty] || '') + ' nhân rủi ro chết ×' + dd.risk + '.'));
if (dd.injured) b.append(line('⚠ Đang bị thương: thất bại lúc này có thể chết. Chữa thương trước khi đột phá.', null, MUC.tim));
if (dp.tamMa) b.append(el('div', S.txt, 'Tâm ma kiếp sẽ gặp: ' + (dp.tamMa.ten || '?') + '. Thắng: tâm ma giảm một nửa rồi mới tung tỉ lệ. Thua: chắc chắn thất bại và mất kết cục nhẹ nhất. Bỏ chạy: thất bại nhẹ (giữ tu vi), tâm ma tăng.'));
b.append(giaiThich('Giả định: chưa tính đan và thiêu đốt bạn sẽ chọn ở màn Đột phá (chọn thêm thì tỉ lệ thành công tăng, game tính lại). Ma niệm (đường ma tu, tâm ma vượt đạo tâm) hay điểm nghịch kinh mạch làm kết cục xấu dễ ra hơn. Mod không soi trước số ngẫu nhiên của game.'));
}, dd && dd.chet > 0 ? 'tim' : dd && dd.tau > 0.1 ? 'do' : null));
a.append(fold('tamma', '👁 Tâm ma và nghiệp' + (tm ? ': ' + num(tm) : ''), nghiep ? 'Trong đó ' + num(nghiep) + ' là nghiệp' : 'Chỉ số ẩn ảnh hưởng đột phá', (b) => {
b.append(el('div', S.txt, 'Tâm ma: ' + num(tm) + ' · đạo tâm: ' + num(cs.dao_tam ?? 0) + ' · khí vận: ' + num(cs.khi_van ?? 0) + (nv.path ? ' · đường tu: ' + ({ chinh: 'chính đạo', ta: 'ma đạo' }[nv.path] || nv.path) : '')));
if (nghiep) b.append(line('Phần tâm ma do nghiệp: ' + num(nghiep) + '. Theo game, phần này tính riêng trong tâm ma (nghiệp không mất đi như tâm ma thường).', null, MUC.vang));
b.append(giaiThich('Theo game: tâm ma càng cao càng khó đột phá; tâm ma ăn mòn đạo tâm. Đánh linh thú hiền, làm việc ác thì tâm ma tăng. Đi ma đạo mà tâm ma vượt mức đạo tâm giữ nổi thì sinh ma niệm, đột phá thất bại sẽ nặng hơn.'));
}, tm > (Number(cs.dao_tam) || 0) ? 'do' : nghiep ? 'vang' : null));
a.append(fold('pham', '💎 Phẩm chất đột phá: Hạ → Hoàn mỹ', dp && Array.isArray(dp.pham) ? 'Lần tới dự kiến: ' + dp.pham.map((x) => PHAM_DP[x] || x).join(' → ') : 'Áp dụng khi đột phá đại cảnh giới', (b) => {
const pc = Object.entries(nv.phamChat || {}); if (pc.length) b.append(el('div', S.txt, 'Đã đạt: ' + pc.map(([k, v]) => ((R.CANH_GIOI || [])[k]?.ten || 'Cảnh giới ' + k) + ' ' + (PHAM_DP[v] || v)).join(' · ')));
if (dp && Array.isArray(dp.pham)) b.append(el('div', S.txt + ';font-weight:700', 'Lên ' + (next?.ten || 'cảnh giới mới') + ': dự kiến ' + dp.pham.map((x) => PHAM_DP[x] || x).join(' → ') + ' (khoảng game tính, có may rủi).'));
b.append(giaiThich('Theo code game: phẩm nền = 1 + bậc đột phá của linh căn + phẩm của các đan phẩm chất dùng khi đột phá (mỗi loại 1 viên). Thiêu đốt từ mức 2 trở lên làm tụt 1 bậc. Tẩu hỏa thì ra Hạ. Phẩm càng cao, đột phá càng đả thông nhiều kinh mạch; Hoàn mỹ còn thêm huyệt.'));
if (dp && Array.isArray(dp.capOptions) && dp.capOptions.length) b.append(el('div', S.sub, 'Màn đột phá của game cho tự hạ trần phẩm để đổi lấy tỉ lệ: ' + dp.capOptions.map((o) => 'tối đa ' + (PHAM_DP[o.cap] || o.cap) + ' +' + Math.round(o.bonus * 1000) / 10 + '%').join(' · ') + '.'));
b.append(nhomT('Đan phẩm chất (nâng phẩm khi đột phá)'));
itemLines(b, ctx, itemsBy(ctx, (it) => (it.dot_pha?.pham || 0) > 0 && (it.dot_pha.canh_gioi_toi_da === undefined || it.dot_pha.canh_gioi_toi_da >= cg1)), (it) => '+' + it.dot_pha.pham + ' phẩm' + (it.dot_pha.canh_gioi_toi_da !== undefined ? ', tới ' + ((R.CANH_GIOI || [])[it.dot_pha.canh_gioi_toi_da]?.ten || '') : ''));
b.append(nhomT('Dưỡng phẩm (nâng phẩm sau khi đã đột phá)'));
const dpOf = (it) => (it.dung || []).find((x) => x && x.duong_pham)?.duong_pham;
itemLines(b, ctx, itemsBy(ctx, (it) => { const x = dpOf(it); return x && (x.canh_gioi === nv.canhGioi || x.canh_gioi === cg1); }), (it) => 'dưỡng phẩm ' + ((R.CANH_GIOI || [])[dpOf(it).canh_gioi]?.ten || '') + (dpOf(it).nam ? ', ' + dpOf(it).nam + ' năm' : ''));
b.append(giaiThich('Chỉ hiện đan đúng cảnh giới hiện tại và cảnh giới kế. Mỗi đan dưỡng phẩm chỉ dùng cho đúng cảnh giới ghi trên đan, mỗi cảnh giới một lần (game ghi lại); dưỡng phẩm tối đa Thượng, Hoàn mỹ chỉ có khi đột phá hoặc trùng kết.'));
b.append(batTat('Nhắc nâng phẩm khi cảnh giới đang ở chưa Hoàn mỹ', () => CFG.nhacPham !== false, (v) => { CFG.nhacPham = v; }, 'Bật (mặc định): Lộ trình hiện thẻ gợi ý dưỡng phẩm / trùng kết, có tỉ lệ ra từng phẩm theo đúng hàm của game.'));
}, dp && Array.isArray(dp.pham) && dp.pham[dp.pham.length - 1] !== 'hoan_my' ? 'vang' : null));
const bc = Number(nv.binhCanh) || 0;
a.append(fold('binh', '🧱 Bình cảnh' + (bc > 0 ? ': đang kẹt' : ''), bc > 0 ? 'Cần đan phá bình cảnh hoặc cơ duyên' : 'Chưa kẹt. Biết trước để chuẩn bị', (b) => {
b.append(giaiThich('Kẹt bình cảnh thì tu vi không lên. Theo game: dùng đan phá bình cảnh khi bế quan (game tự hỏi), hoặc gặp cơ duyên làm bình cảnh lỏng đi hay vỡ tung.'));
const pbOf = (it) => (it.dung || []).find((x) => x && x.pha_binh_canh)?.pha_binh_canh;
itemLines(b, ctx, itemsBy(ctx, (it) => { const x = pbOf(it); return x && (x.canh_gioi === nv.canhGioi || x.canh_gioi === cg1); }), (it) => 'phá ' + Math.round((pbOf(it).phan || 0) * 100) + '% bình cảnh ' + ((R.CANH_GIOI || [])[pbOf(it).canh_gioi]?.ten || ''));
b.append(el('div', S.sub, 'Chỉ hiện đan đúng cảnh giới hiện tại và cảnh giới kế (đan phá bình cảnh nào dùng cho cảnh giới đó, theo dữ liệu game).'));
}, bc > 0 ? 'do' : null));
a.append(fold('seo', '🩹 Sẹo do đột phá thất bại', 'Đan chữa sẹo, đỡ hại lần đột phá sau', (b) => {
b.append(el('div', S.sub, 'Đột phá thất bại có thể để lại sẹo. Dữ liệu game có các đan chữa sẹo dưới đây.'));
itemLines(b, ctx, itemsBy(ctx, (it, d) => d.includes('heal_breakthrough_scar') && (it.canh_gioi ?? 0) <= cg1), (it) => 'dùng từ ' + ((R.CANH_GIOI || [])[it.canh_gioi ?? 0]?.ten || ''));
}));
const km = nv.kinhMach || {}; const tac = (km.trangThai || []).filter((x) => x === 'tac').length;
a.append(fold('km', '🌀 Kinh mạch tắc, tổn' + (tac ? ': ' + tac + ' ô tắc' : ''), 'Đả thông ô tắc, chữa ô tổn', (b) => {
b.append(giaiThich('Theo game: ô tắc dùng đan đả thông (chọn ô ở màn Kinh mạch); ô tổn phải chữa thành ô tắc trước rồi mới đả thông. Mỗi đan chỉ với tới một số vùng, đan phẩm cao với xa hơn.'));
const reach = (it, k) => (it.dung || []).find((x) => x && x[k] !== undefined)?.[k];
b.append(nhomT('Đả thông ô tắc')); itemLines(b, ctx, itemsBy(ctx, (it) => reach(it, 'unlock_cell') !== undefined && (it.canh_gioi ?? 0) <= cg1), (it) => 'với tới vùng bậc ' + reach(it, 'unlock_cell'));
b.append(nhomT('Chữa ô tổn')); itemLines(b, ctx, itemsBy(ctx, (it) => reach(it, 'heal_cell') !== undefined && (it.canh_gioi ?? 0) <= cg1), (it) => 'với tới vùng bậc ' + reach(it, 'heal_cell'));
b.append(el('div', S.sub, 'Chỉ hiện đan dùng được tới cảnh giới kế của bạn.'));
}, tac ? 'vang' : null));
const khoa = [];
if (!ownSect(ctx)) khoa.push(['🏯 Tông môn', 'Bái nhập tông môn khi tông mở tuyển đồ đệ (để ý tin tuyển đồ của các tông), hoặc được người tiến cử. Có tông môn thì có chỗ bế quan, việc tông giao, công tích để lên chức.']);
if (!ownDongPhu(ctx)) khoa.push(['🏠 Động phủ', 'Mua hoặc lập động phủ ở nơi yên tĩnh, linh khí tốt để bế quan, trồng linh dược, đặt trận bàn.']);
if (!ownPet(ctx)) khoa.push(['🐾 Ngự linh', 'Thu phục linh thú gặp trên đường hoặc ấp trứng thú, rồi đeo vào ô linh thú (bảng Ngự linh của game, phím P).']);
if (!nv.natal) khoa.push(['⚔ Pháp bảo bản mệnh', 'Luyện hóa một pháp khí thành pháp bảo bản mệnh để nó lớn dần theo bạn.']);
if (khoa.length) a.append(fold('khoa', '🔒 Chưa mở khóa (' + khoa.length + ')', khoa.map((x) => x[0].replace(/^\S+\s/, '')).join(' · '), (b) => { for (const [t, x] of khoa) b.append(el('div', S.txt, t + ': ' + x)); b.append(el('div', S.sub, 'Mở khóa xong thì mục tương ứng tự hiện trong mod.')); }));
a.append(fold('chuong', '🪷 Chướng (tâm cảnh)', nv.obstacle ? 'Đang gặp chướng' : 'Đã gặp ' + (nv.obstaclesSeen || []).length + ' loại chướng', (b) => {
const ci = nv.obstacle ? chuongInfo() : null;
if (ci) { b.append(el('div', S.txt + ';font-weight:700;color:#8a5a00', '🪷 Đang mang ' + ci.ten)); if (ci.cach) b.append(el('div', S.txt, '👉 Cách phá: ' + ci.cach)); if (ci.chung) b.append(el('div', S.sub, ci.chung)); }
else b.append(el('div', S.txt, nv.obstacle ? 'Bạn đang có một chướng chưa phá. Phá được thì ngộ ra đạo, mở thêm lợi ích (game báo "Phá …, ngộ được …").' : 'Hiện không có chướng.'));
if (!ci) b.append(el('div', S.sub, 'Chướng được phá qua sự kiện, cơ duyên trong game.'));
}, nv.obstacle ? 'vang' : null));
}
const MUC_TEN = { an_toan: 'Xanh · an toàn', ngang_suc: 'Vàng · ngang sức', hiem: 'Đỏ · nguy hiểm', tu_dia: 'Tím · tử địa' };
const MUC_MAU = { an_toan: '#3d8a4a', ngang_suc: '#c9a032', hiem: '#c4472c', tu_dia: '#6a1b7a' };
const MUC_BAC = { an_toan: 0, ngang_suc: 1, hiem: 2, tu_dia: 3 };
const lock = (text, why) => { const r = el('div', 'display:flex;gap:6px;align-items:flex-start;padding:6px 8px;border:1px dashed var(--vien-muc);border-radius:6px;color:var(--muc-nhat);' + F(13)); r.append(el('span', 'flex:0 0 auto', '🔒'), el('span', 'flex:1;min-width:0;line-height:1.4', text + (why ? ': ' + why : ''))); r.setAttribute('data-tip', 'Phần này đang khóa vì chưa đủ điều kiện' + (why ? ': ' + why : '') + '. Đủ điều kiện thì tự mở.'); return r; };
const regionLevel = (ctx, slot) => safe(() => { const d = C('encounter/do_hiem'); return d.mucHiem(d.shownChenh(ctx, ctx.run, slot))?.id; }, null);
const G = () => TT.game;
const yen = (f, d = null) => { try { return f(); } catch (e) { return d; } };
let DM_MOD; const daMo = (slot) => { if (DM_MOD === undefined) DM_MOD = safe(() => Object.values(TT.core || {}).find((m) => m && typeof m.slotDaMo === 'function'), null) || null; return DM_MOD ? !!yen(() => DM_MOD.slotDaMo(TT.game.state, slot), true) : true; };
const TU_DANH = { enabled: true, autoEndTurn: true, usePills: false, useTalismans: false, skillPriority: [] };
let TD_MOD; const tuDanhMod = () => { if (TD_MOD === undefined) TD_MOD = safe(() => Object.values(TT.core || {}).find((m) => m && typeof m.nextAutomatedAction === 'function'), null) || null; return TD_MOD; };
const danHoi = (nv) => safe(() => { const its = ctxNow().content.items; const L = [];
{ const pk = fn('character/heal_item', 'pickHealItem'); const p = pk ? safe(() => pk(nv, its, CFG.san.anDan === 'lon' ? 'strongest' : 'cheapest', TT.state().run.flags || {}), null) : null; const it0 = p && p.id ? its.get(p.id) : null; if (it0) return { id: p.id, ten: it0.ten, pc: Number(it0.pham_cap) || 1, heal: p.heal }; }
for (const id of Object.keys(nv.tuiDo || {})) { if (!(nv.tuiDo[id] > 0)) continue; const it = its.get(id); const d = it && it.dung;
const hl = Array.isArray(d) ? d.find((e) => e && typeof e.heal === 'number') : null; if (!it || !hl) continue;
const pc = Number(it.pham_cap) || 1; if (it.canh_gioi !== undefined && nv.canhGioi > it.canh_gioi + 2) continue; L.push({ id, ten: it.ten, pc, heal: hl.heal }); }
L.sort((a, b) => CFG.san.anDan === 'lon' ? b.pc - a.pc || b.heal - a.heal : a.pc - b.pc || a.heal - b.heal); return L[0] || null; }, null);
const AUTO = { on: false, timer: null, n: 0, log: [], why: '', hunting: false, tired: {}, startYear: 0, lastSlot: null, base: null, origin: null, st: null, vayOk: false };
let KV_BAD = null;
const buildKvBad = (cx) => { const out = []; const seen = new WeakSet(); let n = 0;
const hasNeg = (eff) => JSON.stringify(eff || '').match(/"khi_van":\s*-/);
const walk = (o, d) => { if (!o || typeof o !== 'object' || d > 9 || seen.has(o) || n > 400000) return; seen.add(o); n++;
if (o instanceof Map) { for (const v of o.values()) walk(v, d + 1); return; }
if (typeof o.text === 'string' && Array.isArray(o.effects) && hasNeg(o.effects)) { const src = o.text.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\\?\{[^}]*\\?\}/g, '.+'); out.push(new RegExp('^' + src + '$')); }
for (const v of Array.isArray(o) ? o : Object.values(o)) walk(v, d + 1); };
safe(() => walk(cx.content, 0)); return out; };
const kvBad = (cx, text) => { if (!KV_BAD) KV_BAD = buildKvBad(cx); const t = String(text || '').replace(/[\ue000-\uf8ff]/g, '').trim(); return KV_BAD.some((r) => r.test(t)); };
const laHac = (ten) => /(^|\s)hạc(\s|$)/i.test(String(ten || ''));
const HIEN = new Map(); const laHien = (ctx, id, ten) => { const def = id && ctx ? safe(() => ctx.content.enemies.get(id), null) : null; if (!def) return laHac(ten);
if (HIEN.has(id)) return HIEN.get(id); const v = def.toc === 'hac' || (Array.isArray(def.roi) && def.roi.some((e) => e && (Number(e.khi_van) < 0 || Number(e.tam_ma) > 0))); HIEN.set(id, v); return v; };
const tenQuai = (t) => String(t || '').replace(/\benemy\.[a-z0-9_]+/g, (m) => safe(() => (ctxNow() || TT.game.readCtx()).content.enemies.get(m)?.ten, null) || m);
const XU_TEN = { hoi: 'Hỏi tôi', tha: 'Tha mạng', ket_lieu: 'Kết liễu', phe: 'Phế tu vi', suu_hon: 'Sưu hồn' };
const capOk = (cg) => { if (cg === null || cg === undefined) return true; const m = CFG.san.capMode;
if (m === 'tat') return true;
if (m === 'tay') { const a = Number(CFG.san.capTu ?? 0); const b = Number(CFG.san.capDen ?? 99); return cg >= Math.min(a, b) && cg <= Math.max(a, b); }
if (m === 'san') { const me = safe(() => Number(runNow().nhanVat.canhGioi), null); return me === null || cg >= me - 1; }
if (m === 'toi') { const me = safe(() => Number(runNow().nhanVat.canhGioi), null); return me === null || Math.abs(cg - me) <= 1; }
return true; };
const capText = () => { const m = CFG.san.capMode; if (m === 'tat') return 'không giới hạn';
if (m === 'tay') { const a = Number(CFG.san.capTu ?? 0); const b = Number(CFG.san.capDen ?? 0); return realmName(Math.min(a, b), 0).replace(/ Sơ kỳ$/, '') + ' → ' + realmName(Math.max(a, b), 0).replace(/ Sơ kỳ$/, ''); }
return m === 'san' ? 'không yếu hơn quá 1 đại cảnh' : m === 'toi' ? 'quanh cảnh giới tôi ±1' : 'không giới hạn'; };
const newStat = () => ({ thang: 0, thua: 0, chay: 0, dichChay: 0, xuTri: 0, lan: 0, tuVi: 0, lt: 0, nam: 0, ms: 0, duoc: {}, mat: {}, last: null });
const bagOf = (nv) => { const o = {}; for (const src of [nv.tuiDo, nv.choCat]) for (const [k, n] of Object.entries(src || {})) o[k] = (o[k] || 0) + Math.floor(Number(n) || 0); return o; };
function trackStat() { const r = runNow(); const S2 = AUTO.st; if (!r || !S2) return; const nv = r.nhanVat;
const now = { tv: Number(nv.tuVi) || 0, lt: Number(nv.linhThach) || 0, nam: Number(r.nam) || 0, t: Date.now(), bag: bagOf(nv), cs: { ...(nv.chiSo || {}), tho: Number(nv.tuoi) || 0, thuong_the: Number(nv.thuongThe) || 0 } }; const L = S2.last;
if (L && L.cs) { S2.cs = S2.cs || {}; for (const k of Object.keys(now.cs)) { const d = (Number(now.cs[k]) || 0) - (Number(L.cs[k]) || 0); if (d && k !== 'tho') S2.cs[k] = (S2.cs[k] || 0) + d; }
const dk = (Number(now.cs.khi_van) || 0) - (Number(L.cs.khi_van) || 0); if (dk < 0 && AUTO.on && CFG.san.dungKhiVan !== false && !(AUTO.bypass || {}).dungKhiVan) { S2.last = now; autoStop('Khí vận bị trừ ' + num(-dk) + ' (theo cài đặt "Khí vận giảm thì dừng").', false, 'dungKhiVan'); return; } }
if (L) { if (now.tv > L.tv) S2.tuVi += now.tv - L.tv; S2.lt += now.lt - L.lt; if (now.nam > L.nam) S2.nam += now.nam - L.nam; S2.ms += Math.min(5000, now.t - L.t);
for (const k of new Set([...Object.keys(now.bag), ...Object.keys(L.bag)])) { const d = (now.bag[k] || 0) - (L.bag[k] || 0); if (d > 0) { S2.duoc[k] = (S2.duoc[k] || 0) + d; const ng = AUTO.nguon || 'Đường đi, sự kiện'; S2.nguon = S2.nguon || {}; const m0 = S2.nguon[ng] = S2.nguon[ng] || {}; m0[k] = (m0[k] || 0) + d; } else if (d < 0) S2.mat[k] = (S2.mat[k] || 0) - d; } }
if (L && AUTO.nguon && Object.keys(now.bag).some((k) => (now.bag[k] || 0) > (L.bag[k] || 0))) AUTO.nguon = null;
S2.last = now; }
const baoCaoSan = (ctx) => { const s2 = AUTO.st; if (!s2) return null; const box = el('div', 'display:grid;gap:3px;margin:4px 0;padding:6px 8px;border-radius:8px;background:rgba(0,0,0,.035);' + F(12.5));
const X = '#2f7a3f', D = '#b8322a'; const sp = (t, m, b) => el('span', 'white-space:nowrap;' + (m ? 'color:' + m + ';' : '') + (b ? 'font-weight:700' : ''), t);
const r1 = el('div', 'display:flex;flex-wrap:wrap;gap:2px 10px'); r1.append(sp('⚔ ' + s2.thang + ' thắng', X, 1)); if (s2.chay) r1.append(sp('🏃 ' + s2.chay + ' bỏ chạy', D, 1)); if (s2.thua) r1.append(sp('💀 ' + s2.thua + ' thua', D, 1));
r1.append(sp('✨ +' + num(Math.round(s2.tuVi)) + ' tu vi', X)); r1.append(sp('💎 ' + (s2.lt >= 0 ? '+' : '') + num(Math.round(s2.lt)) + ' linh thạch', s2.lt >= 0 ? X : D)); r1.append(sp('⏳ ' + num(s2.nam, 1) + ' năm', null)); box.append(r1);
const ph = {}; let tot = 0; for (const [id, n] of Object.entries(s2.duoc || {})) { const it = yen(() => ctx.content.items.get(id)); const p = Math.max(1, Math.min(8, Number(it && it.pham_cap) || 1)); ph[p] = (ph[p] || 0) + n; tot += n; }
if (tot) { const r2 = el('div', 'display:flex;flex-wrap:wrap;gap:2px 8px;align-items:baseline'); r2.append(sp('🎁 ' + tot + ' món:', null, 1)); for (const p of Object.keys(ph).sort((a, b) => b - a)) r2.append(sp(PHAM[p] + ' ' + ph[p], 'var(--pham-' + p + ')', 1)); box.append(r2); }
const hai = []; const cs = s2.cs || {}; if ((cs.thuong_the || 0) > 0) hai.push('bị thương'); if ((cs.khi_van || 0) < 0) hai.push('khí vận ' + num(cs.khi_van)); if ((cs.tam_ma || 0) > 0) hai.push('tâm ma +' + num(cs.tam_ma)); const mat = Object.values(s2.mat || {}).reduce((a, b) => a + b, 0); if (mat) hai.push('dùng/ném ' + mat + ' món');
box.append(hai.length ? el('div', 'color:' + D, '⚠ ' + hai.join(' · ')) : el('div', 'color:' + X, '✓ Không có hại')); return box; };
const statBox = (ctx, full) => { const s2 = AUTO.st; if (!s2) return null; const box = el('div', 'display:grid;gap:4px;margin-top:4px');
const g3 = el('div', 'display:flex;flex-wrap:wrap;gap:2px 12px;align-items:baseline');
const o = (k, v, tip) => { const c = el('span', 'white-space:nowrap;' + F(12.5)); c.append(el('b', 'color:var(--muc);' + F(13.5), String(v)), document.createTextNode(' ' + k.toLowerCase())); if (tip) c.setAttribute('data-tip', tip); g3.append(c); };
o('Thắng', s2.thang, 'Số trận thắng: đếm theo kết quả trận của game (dòng "Đánh bại …" hoặc trận kết thúc thắng).'); o('Bỏ chạy', s2.chay, 'Số lần mod bỏ chạy khỏi trận dự đoán thua (ném linh thạch, ném đồ hoặc bạn đồng ý huyết độn).'); o('Thua', s2.thua, 'Số trận thua (game ghi). Mod chỉ tốc chiến khi game dự đoán thắng, nên thua là chuyện hiếm.');
o('Tu vi', '+' + num(Math.round(s2.tuVi)), 'Tu vi tăng thêm lúc mod săn. Đúng lúc lên bậc nhỏ, game trừ tu vi để lên bậc nên phần đó có thể không tính hết.');
o('Linh thạch', (s2.lt >= 0 ? '+' : '') + num(Math.round(s2.lt)), 'Linh thạch chênh lệch lúc mod săn: nhặt được trừ đi phần ném khi bỏ chạy.');
o('Năm game', num(s2.nam, 1), 'Số năm trong game đã trôi khi mod săn (lần dấu, đi đường, đánh trận).');
box.append(g3);
const list = (m) => Object.entries(m).sort((p, q) => q[1] - p[1]).slice(0, 10).map(([id, n]) => itemName(ctx, id) + ' ×' + n).join(', ');
if (full && Object.keys(s2.duoc).length) box.append(el('div', S.txt, '🎁 Nhặt được: ' + list(s2.duoc) + (Object.keys(s2.duoc).length > 10 ? '…' : '')));
if (full && Object.keys(s2.mat).length) box.append(el('div', S.txt, '📤 Đã ném / dùng: ' + list(s2.mat)));
if (full && s2.nguon && Object.keys(s2.nguon).length) { box.append(el('div', 'font-weight:700;' + F(12.5), '📦 Đồ rơi theo nguồn')); for (const [ng, m0] of Object.entries(s2.nguon).slice(0, 12)) box.append(el('div', S.txt, '· ' + ng + ': ' + list(m0))); }
const csd0 = Object.entries(s2.cs || {}).filter(([, v]) => Math.abs(v) >= 0.01).sort((p, q) => Math.abs(q[1]) - Math.abs(p[1])); const csd = full ? csd0 : csd0.slice(0, 3); if (csd.length) box.append(el('div', S.txt, (full ? '📈 Chỉ số đổi: ' : '📈 ') + csd.map(([k, v]) => (k === 'thuong_the' ? 'Thương thế' : (STAT_TIP[k] || k).split(':')[0]) + ' ' + (v > 0 ? '+' : '') + num(Math.round(v * 100) / 100)).join(' · ')));
box.append(el('div', S.sub, s2.lan + ' lượt săn · ' + Math.round(s2.ms / 60000) + ' phút chạy thật' + (s2.xuTri ? ' · xử trí ' + s2.xuTri + ' kẻ bại trận' : '') + (s2.dichChay ? ' · ' + s2.dichChay + ' lần địch bỏ chạy' : '')));
return box; };
const enemyCg = (ctx, id) => safe(() => ctx.content.enemies.get(id)?.canh_gioi, null);
const travelBetween = (ctx, from, to) => { const f = fn('world/travel', 'travelYears'); if (!f || !from) return null; if (from === to) return 0; return safe(() => f({ ...ctx, run: { ...ctx.run, viTri: from } }, to), null); };
const alog = (t) => { t = tenQuai(t); const r = runNow(); AUTO.log.unshift({ t, nam: r ? r.nam : 0 }); if (AUTO.log.length > 80) AUTO.log.pop(); act('săn: ' + t.slice(0, 60)); };
const autoBadge = () => { if (FAB) FAB.style.boxShadow = AUTO.on ? '0 0 0 2px #3d8a4a,0 0 0 4.5px #f3ead6,0 2px 6px rgba(0,0,0,.45)' : '0 0 0 1.5px #3a2a1c,0 2px 6px rgba(0,0,0,.45)'; };
const BAN = { on: false };
const BAN_LOAI = [['yeu_tai', 'Yêu tài'], ['nguyen_lieu', 'Nguyên liệu'], ['phap_khi', 'Pháp khí'], ['cong_phap', 'Công pháp'], ['don_phuong', 'Đan phương'], ['phu_luc', 'Phù'], ['linh_duoc', 'Linh dược'], ['dan_duoc', 'Đan dược']];
const banCfg = () => { CFG.ban = Object.assign({ loai: ['yeu_tai', 'nguyen_lieu'], tu: 1, pham: 4, giu: 0, he: [], q: '', khoa: {} }, CFG.ban || {}); const b = CFG.ban; if (!b.b411) { b.b411 = 1; if (Number(b.pham) === 3) b.pham = 4; } if (!Array.isArray(b.he)) b.he = []; if (!b.khoa || typeof b.khoa !== 'object') b.khoa = {}; return b; };
const xepTui = (ctx, id) => { const nv = ctx.run.nhanVat; const it = ctx.content.items.get(id); if (!it) return null; const cg = nv.canhGioi || 0; const icg = it.canh_gioi ?? cg; const p = it.pham_cap || 0;
if ((CFG.watch || []).includes(id)) return ['giu', 'đang canh', 1];
if (it.dot_pha && (it.dot_pha.canh_gioi === cg + 1 || it.dot_pha.canh_gioi === cg)) return ['giu', 'đan đột phá cảnh giới kế', 1];
if (it.tu_luyen && (it.tu_luyen.canh_gioi === undefined || it.tu_luyen.canh_gioi === cg)) return ['giu', 'đan tu luyện đúng cảnh giới', 1];
if (it.cho_an && (it.cho_an.loai || []).some((k) => (nv.familiars || []).some((f) => f.kind === k))) return ['giu', 'liệu cho linh thú đang nuôi', 1];
if (safe(() => C('character/kinh_mach').laManh(it), false) && icg >= cg - 1) return ['giu', 'mảnh kinh mạch hợp cảnh giới', 1];
if (icg >= cg) return ['giu', 'đúng hoặc trên cảnh giới'];
if (icg < cg - 1 && p <= 2 && (it.gia || 0) <= 60 * (cg + 1)) return ['rac', 'dưới cảnh giới, phẩm thấp, rẻ'];
return ['ban', 'dưới cảnh giới, ít dùng tới']; };
const giuChac = (ctx, id, vk) => { const it = ctx.content.items.get(id); if (!it) return ''; if (vk && vk.has(id)) return 'vật theo kiếp'; const d = it.dung; if (Array.isArray(d) && d.some((e) => e && typeof e.heal === 'number')) return 'đồ chữa thương'; const x = xepTui(ctx, id); return x && x[2] ? x[1] : ''; };
const banLoc = (tay) => { const b = banCfg(); const s = TT.state(); const nv = s.run.nhanVat; const ctx = ctxNow(); const hold = {}; const vk = new Set((s.meta && s.meta.vatTheoKiep) || []);
for (const id of Object.keys(nv.tuiDo || {})) if (b.khoa[id] || giuChac(ctx, id, vk)) hold[id] = 1e9;
const F = { kinds: (b.loai || []).filter((k) => BAN_LOAI.some((x) => x[0] === k)), minGrade: Math.max(1, Math.floor(Number(b.tu) || 1)), maxGrade: Math.min(4, Math.max(1, Math.floor(Number(b.pham) || 4))), keepEach: Math.max(0, Math.min(99, Math.floor(Number(b.giu) || 0))), hold, trade: 'all' };
if (tay) F.maxGrade = Math.max(1, Math.min(8, Math.floor(Number(b.pham) || 4))); if (F.minGrade > F.maxGrade) F.minGrade = F.maxGrade;
if (b.he.length) F.elements = b.he.slice(); if (b.q) F.query = String(b.q); return F; };
const banXem = (ctx, F) => { const its = ctx.content.items; const out = []; const q = F.query ? norm(F.query) : '';
for (const [id, n0] of Object.entries(ctx.run.nhanVat.tuiDo || {})) { const n = Math.floor(Number(n0) || 0); if (n <= 0) continue; const it = its.get(id); if (!it || !F.kinds.includes(it.loai)) continue;
if (F.elements && !F.elements.some((h) => (it.he || []).includes(h))) continue; if (q && !norm(it.ten).includes(q)) continue; const p = it.pham_cap || 0; if (p < F.minGrade || p > F.maxGrade) continue;
const du = n - F.keepEach; if (du <= 0) continue; const h = F.hold[id] || 0; out.push({ id, it, n: Math.max(0, du - h), khoa: h > 0 }); }
return out.sort((x, y) => (y.it.gia || 0) * y.n - (x.it.gia || 0) * x.n); };
const conBan = () => safe(() => { const cx = ctxNow(); return cx ? banXem(cx, banLoc(BAN.why === 'tay')).filter((x) => x.n > 0).length : 0; }, 0);
const laThanh = (ctx, slot) => ['kinh_do', 'thanh', 'tran', 'thon', 'gia_toc'].includes(safe(() => ctx.world.info(slot)?.diaDanh?.loai, '') || '');
const laTiem = (ctx, id) => { const d = safe(() => ctx.content.encounters.get(id), null); return !!d && (d.giao_dien === 'cua_hang' || (!d.giao_dien && d.kind === 'cua_hang')) && !!(d.ke_hang && d.ke_hang.length); };
const tiemGan = (ctx) => { let best = null; for (const slot of ctx.run.daKhamPha || []) { if (BAN.khong[slot] || !laThanh(ctx, slot) || safe(() => G().travelBlockReason(slot), null)) continue; const y = slot === ctx.run.viTri ? 0 : travelY(ctx, slot); if (y === null || y > 2) continue; if (!best || y < best.y) best = { slot, y, ten: placeName(ctx, slot) }; } return best; };
function banXong(why) { if (!BAN.on) return; BAN.con = conBan(); BAN.on = false; const r = runNow(); AUTO.banT = r ? r.nam : 0; AUTO.baoTui = false;
const kq = (BAN.ban ? 'Đã bán ' + BAN.ban + ' món, +' + num(BAN.lt || 0) + ' linh thạch' : 'Không bán được món nào' + (why ? ' (' + why + ')' : '')) + (BAN.ban && BAN.con ? ' · còn ' + BAN.con + ' loại không tiệm nào mua' : '') + '.'; alog('🏪 ' + kq); if (BAN.why === 'tay') { toast('🏪 ' + kq); safe(banNutVe); }
if (BAN.why === 'tay' && BAN.ve && BAN.ban && r && r.viTri !== BAN.ve && !r.tran && !r.active) { const ve0 = BAN.ve; setTimeout(() => safe(() => { const r2 = runNow(); if (r2 && !BAN.on && !AUTO.on && !r2.active && !r2.tran && r2.seed + '|' + r2.kiep === BAN.kiep && r2.nam === r.nam && r2.viTri === r.viTri) { alog('🏪 Bán xong, quay về chỗ cũ.'); G().travelTo(ve0); } }), 600); }
safe(() => document.querySelectorAll('.htt-ban-bang').forEach((x) => x._ve && x._ve())); }
function banStart(why) { if (BAN.on) return; if (!banLoc().kinds.length) { toast('🏪 Chưa chọn loại đồ để bán (⚙ Cài đặt săn → Bán ở tiệm).'); return; } Object.assign(BAN, { on: true, why, thu: {}, khong: {}, ban: 0, lt: 0, t0: Date.now(), soThanh: 0, ve: safe(() => runNow().viTri, null), kiep: safe(() => runNow().seed + '|' + runNow().kiep, '') }); alog('🏪 Đi bán đồ theo bộ lọc.'); safe(banNutVe);
if (why === 'tay' && !AUTO.on) { const loop = () => { if (!BAN.on || AUTO.on) return; let w = null; try { w = banStep(); } catch (e) { note(e); banXong('lỗi'); return; } if (BAN.on) setTimeout(loop, w || 1000); }; loop(); } }
function banStep() { const g = G(); const r = runNow(); if (!r || r.tran || r.bienCo || r.realmTrip) return null; if (BAN.kiep && r.seed + '|' + r.kiep !== BAN.kiep) { BAN.on = false; safe(banNutVe); return null; }    if (r.truyDuoi) { banXong('đang bị truy đuổi'); return null; }
if (Date.now() - BAN.t0 > 180000) { banXong('quá lâu chưa tới được tiệm'); return null; }
const ctx = ctxNow(); if (!ctx) return null;
if (r.active) { if (r.active.done || r.active.waiting || !safe(() => g.shopView(), null)) return null; const F = banLoc(BAN.why === 'tay'); const p = safe(() => g.previewBulkSell(F), null);
if (p && p.totalQty > 0) { const dem = (nv) => Object.values(nv.tuiDo || {}).reduce((a, b) => a + (b > 0 ? b : 0), 0); const lt0 = Number(r.nhanVat.linhThach) || 0; const n0 = dem(r.nhanVat); const tui0 = { ...(r.nhanVat.tuiDo || {}) }; if (safe(() => { g.shopSellBulk(F); return true; }, false)) { const nv1 = runNow().nhanVat; const n1 = n0 - dem(nv1); const lt1 = Number(nv1.linhThach) || 0; if (n1 > 0) { BAN.ban += n1; BAN.lt += lt1 - lt0; banGhi(r, ctx, tui0, nv1, n1, lt1 - lt0); alog('🏪 Bán ' + n1 + ' món ở ' + placeName(ctx, r.viTri) + ', +' + num(lt1 - lt0) + ' linh thạch.'); } } }
BAN.thu[r.viTri + '|' + r.active.id] = 1; safe(() => g.leaveShop()); if (runNow().active) safe(() => g.closeEncounter()); return 500; }
if (laThanh(ctx, r.viTri) && !BAN.khong[r.viTri]) { if (r.oNoi !== r.viTri) { safe(() => g.reopenPlace()); return 400; }
const hd = htViecHere(ctx).filter((h) => laTiem(ctx, h.id) && !BAN.thu[r.viTri + '|' + h.id]).sort((a, b) => (b.id === 'ev.tiem_tap_hoa') - (a.id === 'ev.tiem_tap_hoa'));
if (BAN.ban > 0 && !hd.length && !conBan()) { banXong(); return 300; }
if (hd.length) { BAN.thu[r.viTri + '|' + hd[0].id] = 1; if (safe(() => { g.chooseActivity(hd[0].id); return true; }, false)) return 500; return 300; }
BAN.khong[r.viTri] = 1; BAN.soThanh++; }
if (BAN.ban > 0 && (!conBan() || BAN.soThanh >= 3)) { banXong(); return 300; } if (BAN.soThanh >= 3) { banXong('3 thành gần nhất không mua loại đồ này'); return null; }
const t = tiemGan(ctx); if (!t) { banXong('không có thành trấn nào trong 2 năm đường'); return null; }
alog('🏪 Đi tới ' + t.ten + ' bán đồ (' + yrs(t.y) + ').'); safe(() => g.travelTo(t.slot)); return 700; }
let BAN_THEM = false; let BAN_HOI2 = 0; let TIEM_C = null; let BAN_LOG_DU = false;
const banGhi = (r, ctx, t0, nv1, n, lt) => safe(() => { const m = []; for (const [id, a] of Object.entries(t0)) { const q = Math.floor((Number(a) || 0) - (Number((nv1.tuiDo || {})[id]) || 0)); if (q > 0) m.push([id, q]); } m.sort((x, y) => y[1] - x[1]);
CFG.banLog = [{ nam: r.nam, noi: placeName(ctx, r.viTri), n, lt, m: m.slice(0, 20), tu: BAN.why === 'san' ? 1 : 0 }].concat(CFG.banLog || []).slice(0, 30); saveCfg(); });
const banNhatKy = (ctx) => { const L = CFG.banLog || []; const w = el('div', 'display:grid;gap:2px'); if (!L.length) return null; const tong = L.reduce((t, x) => t + (x.lt || 0), 0);
w.append(nhomT('📒 Nhật ký bán (' + L.length + ' lần · +' + num(tong) + ' linh thạch)'));
for (const x of (BAN_LOG_DU ? L : L.slice(0, 3))) { const d = el('div', 'display:grid;gap:1px;padding:3px 0;border-top:1px solid var(--vien-hud,#cbbd9f);cursor:pointer'); const ct = el('div', S.sub + ';display:none;padding-left:10px', (x.m || []).map(([id, q]) => itemName(ctx, id) + ' ×' + q).join(' · ') + ((x.m || []).length >= 20 ? ' …' : ''));
d.append(el('div', F(12.5), 'Năm ' + Math.floor(x.nam) + ' · ' + x.noi + ' · ' + x.n + ' món · +' + num(x.lt) + ' linh thạch' + (x.tu ? ' · Tự Săn' : '') + ' ▸'), ct); d.onclick = () => { ct.style.display = ct.style.display === 'none' ? 'block' : 'none'; }; w.append(d); }
if (L.length > 3) w.append(row(btn(BAN_LOG_DU ? 'Thu gọn' : 'Xem thêm (' + (L.length - 3) + ')', () => { BAN_LOG_DU = !BAN_LOG_DU; safe(() => document.querySelectorAll('.htt-ban-bang').forEach((x) => x._ve && x._ve())); }, 'nut-nho'), btn('Xoá nhật ký', () => { CFG.banLog = []; saveCfg(); safe(() => document.querySelectorAll('.htt-ban-bang').forEach((x) => x._ve && x._ve())); }, 'nut-nho')));
return w; };
const banBam = (nb, n) => { const ly = banKhong(); if (ly) { toast('💰 Chưa bán được: ' + ly + '.'); return; } const ctx = ctxNow(); const r = runNow(); if (!ctx || !r) return;
if (Date.now() > BAN_HOI2) { BAN.khong = BAN.khong || {}; const o = laThanh(ctx, r.viTri) || !!(r.active && safe(() => G().shopView(), null)); const t = o ? null : safe(() => tiemGan(ctx), null);
if (!o && !t) { toast('💰 Chưa bán được: không có thành trấn nào trong 2 năm đường.'); return; }
BAN_HOI2 = Date.now() + 4000; nb.textContent = (o ? '💰 Chạm lại để bán ' + n + ' món' : '💰 Chạm lại: đi ' + t.ten + ' (' + yrs(t.y) + ') bán') + (Number(banCfg().pham) >= 5 ? ' · có phẩm Thiên+' : '');
setTimeout(() => { if (nb.isConnected && !BAN.on && Date.now() > BAN_HOI2) nb.textContent = '💰 Bán ' + n + ' món'; }, 4100); return; }
BAN_HOI2 = 0; act('bán theo bộ lọc'); banStart('tay'); if (BAN.on) { nb.textContent = '⏳ Đang đi bán…'; nb.disabled = true; } };
const banBang = (ctx) => { const w = el('div', 'display:grid;gap:6px'); w.className = 'htt-ban-bang';
const pham = [1, 2, 3, 4, 5, 6, 7].map((p) => [p, PHAM[p]]);
const ve = () => { w.textContent = ''; const b = banCfg(); const cx = ctxNow() || ctx; const FL = banLoc(true); const L = banXem(cx, FL); const vk = new Set(safe(() => TT.state().meta.vatTheoKiep, null) || []);
const lai = () => { saveCfg(); ve(); };
w.append(hang('Loại *', null, chonNut(BAN_LOAI, (k) => b.loai.includes(k), (k) => { const i = b.loai.indexOf(k); if (i >= 0) b.loai.splice(i, 1); else b.loai.push(k); lai(); })),
hang('Phẩm từ', null, chonNut(pham, (p) => Number(b.tu || 1) === p, (p) => { b.tu = p; if (Number(b.pham) < p) b.pham = p; lai(); })),
hang('Phẩm tới', null, chonNut(pham, (p) => Number(b.pham) === p, (p) => { b.pham = p; if (Number(b.tu || 1) > p) b.tu = p; lai(); })));
if (Number(b.pham) >= 5) w.append(el('div', S.sub + ';color:' + MUC.do, 'Khoảng chọn có phẩm Thiên trở lên. Tự Săn vẫn chỉ bán tới phẩm Địa.'));
w.append(hang('Giữ lại mỗi thứ', null, soO(() => b.giu || 0, (v) => { b.giu = v; ve(); }, 0, 99)));
w.append(row(btn('Lọc thêm ' + (BAN_THEM ? '▴' : '▾') + (b.he.length || b.q ? ' · đang lọc' : ''), () => { BAN_THEM = !BAN_THEM; ve(); }, 'nut-nho')));
if (BAN_THEM) { const he = [...new Set(Object.keys(cx.run.nhanVat.tuiDo || {}).flatMap((id) => safe(() => cx.content.items.get(id).he, null) || []))].filter((h) => HE_TEN[h]);
if (he.length) w.append(hang('Hệ', null, chonNut(he.map((h) => [h, HE_TEN[h]]), (h) => b.he.includes(h), (h) => { const i = b.he.indexOf(h); if (i >= 0) b.he.splice(i, 1); else b.he.push(h); lai(); })));
const q = el('input', 'font-size:16px;min-height:32px;padding:2px 8px;border-radius:8px;border:1px solid var(--vien-muc);background:transparent;color:inherit;width:100%;box-sizing:border-box'); q.type = 'text'; q.placeholder = 'Tên món có chữ…'; q.value = b.q || ''; q.onchange = () => { b.q = q.value.trim(); lai(); };
w.append(hang('Tên', null, q)); }
const ban = L.filter((x) => x.n > 0); const giu = L.filter((x) => x.khoa); const tN = ban.reduce((t, x) => t + x.n, 0); const tG = ban.reduce((t, x) => t + x.n * (x.it.gia || 0), 0);
const hangB = (x) => { const r = el('div', 'display:flex;gap:6px;align-items:center;padding:3px 0;border-top:1px solid var(--vien-hud,#cbbd9f)'); const ic = safe(() => icon(x.id, 24), null); if (ic) r.append(ic);
const ly = b.khoa[x.id] ? 'bạn đã khóa' : x.khoa ? giuChac(cx, x.id, vk) : 'bán ' + x.n + (x.it.gia ? ' · giá gốc ' + num(x.it.gia) : '');
const t = el('div', 'flex:1;min-width:0;display:grid'); t.append(el('span', 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;' + F(13) + ';color:var(--pham-' + (x.it.pham_cap || 1) + ',inherit)', x.it.ten + ' ×' + (cx.run.nhanVat.tuiDo[x.id] | 0)), el('span', S.sub, ly)); r.append(t);
if (b.khoa[x.id] || !x.khoa) r.append(btn(b.khoa[x.id] ? '🔓 Mở' : '🔒 Giữ', () => { if (b.khoa[x.id]) delete b.khoa[x.id]; else b.khoa[x.id] = 1; act('khóa bán ' + x.id); lai(); }, 'nut-nho')); return r; };
w.append(fold('ban_xem', 'Sẽ bán ' + ban.length + ' loại · ' + tN + ' món', 'Giá gốc ~' + num(tG) + ' · tiệm trả theo giá nơi đó', (bx) => { if (!ban.length) bx.append(el('div', S.sub, 'Không có món nào khớp bộ lọc.')); for (const x of ban.slice(0, 80)) bx.append(hangB(x)); if (ban.length > 80) bx.append(el('div', S.sub, '… còn ' + (ban.length - 80) + ' loại.')); }));
if (giu.length) w.append(fold('ban_giu', '🔒 Luôn giữ ' + giu.length + ' loại', 'Bạn khóa, hoặc đồ đang cần (chữa thương, vật theo kiếp, đan đột phá…)', (bx) => { for (const x of giu.slice(0, 80)) bx.append(hangB(x)); }));
const nb = btn(BAN.on ? '⏳ Đang đi bán…' : '💰 Bán ' + tN + ' món', () => banBam(nb, tN), 'nut-chinh'); nb.classList.add('htt-ban-muc'); nb.disabled = !tN || BAN.on || !b.loai.length;
w.append(row(nb, iTip('Game chỉ cho bán khi nhân vật đứng trong tiệm, nên không bán thẳng ở bãi được. Bấm Bán (chạm 2 lần): đang ở thành thì vào tiệm bán luôn; ở ngoài thì mod tự đi tới thành gần nhất (tối đa 2 năm đường), bán bằng đúng nút Bán nhanh của game, tiệm không mua thì thử tiệm khác, xong quay về chỗ cũ. Món 🔒 và đồ đang cần luôn giữ.')));
if (!L.length && !b.loai.length) w.append(el('div', S.sub, 'Chọn ít nhất 1 loại đồ.'));
const nk = safe(() => banNhatKy(cx), null); if (nk) w.append(nk); };
w._ve = ve; ve(); return w; };
const banDongSan = () => { const b = banCfg(); const w = el('div', 'display:grid;gap:2px');
w.append(batTat('💰 Túi đầy thì tự đi bán', () => !!CFG.san.banTiem, (v) => { CFG.san.banTiem = v; }, 'Mặc định Tắt. Bật: túi đầy thì mod đi tới thành gần nhất (tối đa 2 năm đường), bán theo bộ lọc chung ở Tìm đồ › Túi đồ bằng đúng nút Bán nhanh của game (Tự Săn chỉ bán tới phẩm Địa), rồi về bãi săn tiếp. Game chỉ cho bán trong tiệm nên không bán thẳng ở bãi được.'));
const s = el('div', S.sub + ';display:flex;gap:6px;align-items:center;flex-wrap:wrap'); s.append('Lọc: ' + ((b.loai || []).map((k) => (BAN_LOAI.find((x) => x[0] === k) || [0, k])[1]).join(', ') || 'chưa chọn loại') + ' · ' + PHAM[Math.max(1, Number(b.tu) || 1)] + '–' + PHAM[Math.min(4, Number(b.pham) || 4)], btn('Sửa lọc', () => { act('sửa lọc bán'); for (const l of [...LIVE]) safe(() => l.open && l.open('tim', 'tui')); }, 'nut-nho'));
w.append(s); return w; };
const banKhong = () => { const r = runNow(); if (!r) return 'chưa vào kiếp'; if (BAN.on) return 'đang đi bán rồi, chờ xong đã'; if (AUTO.on) return 'Tự Săn đang chạy (bấm Dừng trước, hoặc bật "Túi đầy thì ghé tiệm" để nó tự bán)';
if (r.tran) return 'đang trong trận'; if (r.bienCo) return 'đang có biến cố'; if (r.realmTrip) return 'đang ở trong bí cảnh'; if (r.truyDuoi) return 'đang bị truy đuổi'; if (r.active && !safe(() => G().shopView(), null)) return 'đang mở một sự kiện, xong việc rồi bán'; return ''; };
function ganTranDK() { const hd = document.querySelector('.tran-vao-hanh-dong'); const cu = document.querySelector('.htt-tran-dk');
if (!hd || !CFG.heLo) { if (cu) cu.remove(); return; } const r = runNow(); if (!r || !r.tran) return; if (cu && cu.nextElementSibling === hd && cu._tran === r.tran) return; if (cu) cu.remove();
const d = safe(() => G().duKienTran(), null); const max = Number(r.tran.ta?.khiHuyetToiDa) || 0; const pc = d && max ? Math.max(0, Math.round((Number(d.khiHuyetThapNhat) || 0) / max * 100)) : null;
const t = !d ? '🔮 Chưa đoán được trận này' : d.thang ? '🔮 Thắng · ' + (d.nHiep || '?') + ' hiệp' + (pc !== null ? ' · còn ≥' + pc + '% máu' : '') : d.ketQua?.enemyFled ? '🔮 Địch sẽ bỏ chạy sau ' + (d.nHiep || '?') + ' hiệp' : '🔮 Thua · nên Bỏ chạy';
const c = d && d.thang ? (pc !== null && pc < 30 ? '#a56a00' : '#2f7a3a') : '#a8322a'; const e = el('div', 'margin:4px auto 6px;padding:3px 12px;width:fit-content;max-width:100%;box-sizing:border-box;border-radius:14px;text-align:center;font-weight:700;color:' + c + ';border:1.5px solid ' + c + ';background:' + c + '14;' + F(13), t);
e.className = 'htt-tran-dk'; e.title = 'Hỗ Trợ Tân Thủ · Hé lộ: dự kiến của chính game cho trận này (đánh đều tay, chưa tính chiêu bạn tự chọn).'; e._tran = r.tran; hd.parentNode.insertBefore(e, hd); }
let BAN_NUT = null; let BAN_HOI = 0;
function banNutVe() { const b = BAN_NUT; if (!b || !b.isConnected) return; b.replaceChildren(); if (BAN.on) { b.append('⏳ Đang đi bán…'); return; } const s = inkIcon('x_ban', 18); s.style.cssText = 'vertical-align:-4px;margin-right:4px'; b.append(s, 'Bán nhanh (mod)'); }
function banKhungGame(b) { const cu = b.nextElementSibling && b.nextElementSibling.classList.contains('htt-ban-khung') ? b.nextElementSibling : null; if (cu) { cu.remove(); return; }
const ctx = ctxNow(); if (!ctx) return; const bc = banCfg(); const L = safe(() => banXem(ctx, banLoc(true)).filter((x) => x.n > 0), []) || []; const n = L.reduce((t, x) => t + x.n, 0);
const k = el('div', 'display:grid;gap:6px;margin:0 0 8px;padding:8px 10px;border-radius:10px;border:1.5px solid var(--vien-muc,#8a7e6b);background:var(--giay,#f3ead6);color:var(--muc,#2b2b2b);' + F(12.5)); k.className = 'htt-ban-khung';
k.append(el('div', 'font-weight:700', 'Sẽ bán ' + n + ' món (' + L.length + ' loại)'), el('div', 'opacity:.8', ((bc.loai || []).map((x) => (BAN_LOAI.find((y) => y[0] === x) || [0, x])[1]).join(', ') || 'chưa chọn loại') + ' · ' + PHAM[Math.max(1, Number(bc.tu) || 1)] + '–' + PHAM[Number(bc.pham) || 4] + ' · giữ ' + (bc.giu || 0) + ' · món 🔒 và đồ đang cần luôn giữ'));
const ly = banKhong(); if (ly) k.append(el('div', 'color:#a8322a', 'Chưa bán được: ' + ly + '.'));
const nb = btn('💰 Bán', () => { k.remove(); const l2 = banKhong(); if (l2) { toast('💰 Chưa bán được: ' + l2 + '.'); return; } act('bán nhanh từ túi game'); banStart('tay'); banNutVe(); }, 'nut-chinh'); nb.disabled = !n || !!ly;
k.append(row(nb, btn('⚙ Xem lọc', () => { k.remove(); act('xem lọc bán'); moMuc(['tim', 'tui']); }, 'nut-phu'), btn('Đóng', () => k.remove(), 'nut-nho'))); safe(() => inkify(k)); b.parentNode.insertBefore(k, b.nextSibling); }
function ganNutBan() { const t = document.querySelector('.bnv-tui'); if (!t || !t.parentNode) return; if (BAN_NUT && BAN_NUT.isConnected && BAN_NUT.nextElementSibling === t) return;
const b = el('button', 'display:block;margin:0 0 6px;min-height:30px;padding:2px 12px;border-radius:15px;font-weight:700;touch-action:manipulation;' + F(12.5)); b.type = 'button'; b.className = 'nut-phu htt-ban-tui';
b.title = 'Hỗ Trợ Tân Thủ: bán theo bộ lọc ở Tìm đồ › Túi đồ của mod, bằng đúng nút Bán nhanh của game.';
b.onclick = (e) => { e.stopPropagation(); if (BAN.on && Date.now() - BAN.t0 > 180000) BAN.on = false; if (BAN.on) return; banKhungGame(b); };
t.parentNode.insertBefore(b, t); BAN_NUT = b; banNutVe(); }
function beQuanTho(y, why) { const g = G(); const nv = runNow().nhanVat; if (typeof g.chuanBiBeQuan !== 'function' || typeof g.beQuan !== 'function' || typeof g.nhapDinh !== 'function') return false;
const max = safe(() => fn('character/character', 'thoNguyenToiDa')(nv), null); if (max && max - nv.tuoi - y < Math.max(Number(CFG.san.thoMin) || 0, 1)) { alog('⏳ Không bế quan (' + why + '): thọ không đủ.'); return false; }
const cb = safe(() => g.chuanBiBeQuan({ nam: y, dan: [] }).cb, null); if (!cb || cb.chan) { alog('🧘 Không bế quan được ở đây' + (cb && cb.chan ? ': ' + String(cb.chan).replace(/[-]/g, '') : '') + '.'); return false; }
const yy = Math.min(y, Number(cb.namToiDa) || y); if (Number(cb.rentPerYear || 0) * yy > (Number(nv.linhThach) || 0)) { alog('🧘 Không đủ linh thạch thuê chỗ bế quan.'); return false; }
const ok = safe(() => { g.beQuan(); if (runNow().active?.id !== 'ev.be_quan') return false; g.choose(0); if (runNow().active?.waiting?.kind !== 'be_quan') return false; g.nhapDinh({ nam: yy, dan: [] }); if (runNow().active?.waiting?.kind === 'be_quan') safe(() => g.nhapDinh(null)); return true; }, false);
if (!ok) { safe(() => { const a = runNow().active; if (a && (a.id === 'ev.be_quan' || a.waiting?.kind === 'be_quan')) g.closeEncounter(); }); return false; }
alog('🧘 Bế quan ' + yrs(yy) + ' (' + why + ').'); if (AUTO.st) AUTO.st.bq = (AUTO.st.bq || 0) + 1; return true; }
let HOI_SAN = 0; const hoiSan = () => { if (!HOI_SAN) { HOI_SAN = 2; for (const m of Object.keys((TT && TT.core) || {})) { const v = safe(() => TT.core[m].HUNT_RECOVERY_YEARS, null); if (typeof v === 'number' && v > 0) { HOI_SAN = v; break; } } } return HOI_SAN; };
function autoStop(why, quiet, key) {
if (BAN.on && BAN.why === 'san') BAN.on = false;
if (!AUTO.on) { if (/^Đạo hữu bấm Dừng/.test(String(why || '')) && AUTO.choTay) { AUTO.choTay = false; if (CFG.sanDang) { CFG.sanDang = 0; saveCfg(); } } return; } AUTO.on = false; clearTimeout(AUTO.timer);
{ const r0 = runNow(); const tay = !!(r0 && (r0.active || r0.tran || r0.bienCo || r0.truyDuoi)) && !/^(Đạo hữu bấm Dừng|Đã tắt)/.test(String(why || '')) && key !== 'thoMin';
const n0 = Date.now(); AUTO.tayT = (AUTO.tayT || []).filter((t) => n0 - t < 120000); if (tay) AUTO.tayT.push(n0); AUTO.choTay = tay && AUTO.tayT.length <= 5;
if (AUTO.choTay) quiet = true; else if (key !== 'trip' && !/^Dừng để mở bản mới/.test(String(why || '')) && CFG.sanDang) { CFG.sanDang = 0; saveCfg(); } } AUTO.why = why || 'Đã dừng.'; AUTO.whyKey = key || null; AUTO.hunting = false; alog('⏹ ' + AUTO.why); autoBadge();
if (!quiet) { notify('san', 'san|' + Date.now(), 'Tự săn đã dừng', AUTO.why + ' · năm ' + Math.floor(safe(() => runNow().nam, 0) || 0), { open: ['td', 'san'] }); toast('Tự săn dừng: ' + AUTO.why); } safe(autoSync);
}
function autoStart(tiep) {
const r = runNow(); if (!r || r.ketThuc) { toast('Chưa vào kiếp.'); return; }
if (!CFG.sanDang) { CFG.sanDang = 1; saveCfg(); }
if (r.realmTrip) { AUTO.choTrip = true; toast('Đang ở trong bí cảnh: ra khỏi bí cảnh rồi mod tự săn tiếp.'); return; }
if (!tiep) { AUTO.bypass = {}; AUTO.skipEnemy = {}; } AUTO.bypass = AUTO.bypass || {}; AUTO.skipEnemy = AUTO.skipEnemy || {}; AUTO.htDone = AUTO.htDone || {}; AUTO.warnFull = false; AUTO.ht = null; AUTO.choTrip = false;
if (!Object.values(CFG.san.mau).some(Boolean)) { toast('Hãy chọn ít nhất một màu được đánh.'); return; }
AUTO.on = true; AUTO.n = 0; AUTO.why = ''; if (!tiep || !AUTO.origin) { AUTO.tired = {}; AUTO.origin = r.viTri; } AUTO.startYear = r.nam; AUTO.base = null;
if (!AUTO.st) AUTO.st = newStat(); AUTO.st.last = null; AUTO.st.lan++; safe(trackStat); AUTO.vayOk = !!r.tran?.req?.siegeLock; alog('▶ Bắt đầu săn. Được đánh: ' + Object.keys(CFG.san.mau).filter((k) => CFG.san.mau[k]).map((k) => MUC_TEN[k]).join(', ') + '.'); autoBadge(); autoTick();
}
const allowed = (lv) => !!(lv && CFG.san.mau[lv]);
function autoTick() {
if (!AUTO.on) return;
let wait = 450;
try { safe(trackStat); wait = autoStep() ?? 450; } catch (e) { note(e); autoStop('Lỗi: ' + (e.message || e)); return; }
if (AUTO.on) { const r0 = runNow(); const sig = r0 ? [r0.nam, r0.viTri, r0.oNoi, r0.active && r0.active.id, r0.active && r0.active.done, r0.active && JSON.stringify(r0.active.waiting || '').slice(0, 40), r0.tran && r0.tran.hiep, r0.tran && r0.tran.ketThuc, Object.keys(r0.nhanVat.tuiDo || {}).length, AUTO.n, BAN.on].join('|') : '';
if (sig === AUTO.wdSig) { if (++AUTO.wdN >= 25) { AUTO.wdN = 0; autoStop('Đứng yên 25 nhịp liền mà không có gì thay đổi, mod dừng cho khỏi treo vô ích.', false, 'wd'); return; } } else { AUTO.wdSig = sig; AUTO.wdN = 0; } }
if (AUTO.on) AUTO.timer = setTimeout(autoTick, wait);
}
function autoStep() {
{ const p = yen(() => document.querySelector('.hud-man-hoi [role="alertdialog"], [role="alertdialog"].hud-xac-nhan')); if (p) { const b = [...p.querySelectorAll('button')].find((x) => !x.classList.contains('nut-chinh')); if (b) { b.click(); alog('✋ Bảng xác nhận của game: chọn Hủy.'); return 500; } } }
const s = TT.state(); const r = s.run; const g = G();
if (!r || r.ketThuc) return autoStop('Kiếp đã kết thúc.');
if (r.realmTrip) { AUTO.choTrip = true; return autoStop('Đang ở trong bí cảnh: tự săn tạm nghỉ. Ra khỏi bí cảnh là mod tự săn tiếp.', false, 'trip'); }
const nv = r.nhanVat; const BY = AUTO.bypass || {};
if (BAN.on && r.active && !r.tran) { const w = banStep(); if (w) return w; }
if (r.tran) {
if (r.tran.ketThuc) { const kq = r.tran.ketThuc; AUTO.nguon = safe(() => (r.tran.dich || []).map((x) => x.ten).filter(Boolean).slice(0, 2).join(', '), null) || AUTO.nguon; AUTO.daDem = true; if (AUTO.st) { if (kq === 'thang') AUTO.st.thang++; else if (kq === 'thua') AUTO.st.thua++; else if (kq === 'enemy_fled') AUTO.st.dichChay++; }
if (kq === 'thua') alog('💀 Thua trận.'); g.xongTran(); return; }
if (r.tran.req?.siegeLock && CFG.san.biVay !== 'danh' && !AUTO.vayOk && !BY.biVay) return autoStop('Bị vây khốn, không còn đường lui. Theo cài đặt, mod dừng để đạo hữu tự xử lý.', false, 'biVay');
const d = g.duKienTran();
if (!d) return autoStop('Không đọc được dự đoán trận.');
if (!d.thang) { for (const i of yen(() => (r.tran.dich || []).flatMap((x) => [x.id, x.ma, x.goc, x.enemyId].filter(Boolean)), []) || []) AUTO.skipEnemy[i] = 1; alog('⚠ Game báo thua trận này: bỏ chạy, gạch con này.'); return autoFlee(); }
{ const toiDa = safe(() => r.tran.ta.khiHuyetToiDa, 0); const mm = Number(CFG.san.mauMin ?? 50); if (toiDa && mm > 0 && (d.khiHuyetThapNhat || 0) / toiDa * 100 < mm) { alog('🩸 Game dự đoán thắng nhưng máu tụt dưới ' + mm + '%: rút lui cho an toàn.'); return CFG.san.chay === 'dung' ? autoStop('Trận này máu dự đoán tụt dưới ' + mm + '%.', false, 'mauMin') : autoFlee(); } }
if (!d.duocTocChien) { const AM = tuDanhMod(); if (AM && typeof g.hanhDongTran === 'function') {   /* 4.6.2: game không cho tốc chiến → dùng ⚡ Tự của game đánh từng lượt */
if (!r.tran.daGiaoChien) { alog('⚔ Game không cho tốc chiến: giao chiến, tự ra chiêu (⚡ Tự của game).'); AUTO.tdN = 0; g.hanhDongTran({ loai: 'giao_chien' }); return 400; }
if (++AUTO.tdN > 400) return autoStop('Trận kéo quá dài, mời đạo hữu xem.');
const a = safe(() => AM.nextAutomatedAction(r.tran, ctxNow().content, TU_DANH), null); if (a) safe(() => g.hanhDongTran(a)); return 350; }
const ids = safe(() => (r.tran.dich || []).flatMap((x) => [x.id, x.ma, x.goc, x.enemyId].filter(Boolean)), []) || [];
if (CFG.san.khongToc === 'bo_qua' && CFG.san.chay === 'tu') { for (const i of ids) AUTO.skipEnemy[i] = 1; alog('⏭ Trận này game không cho tốc chiến (địch tinh anh, bị ép đánh hoặc đang bị thương): bỏ qua con này.'); return autoFlee('Trận không cho tốc chiến'); }
return autoStop('Trận này game không cho tốc chiến. Mời đạo hữu tự đánh tay, hoặc đổi "Trận không cho tốc chiến" thành Bỏ qua con đó.', false, 'khongToc'); }
alog('⚔ Tốc chiến (game dự đoán thắng).'); g.tocChienTran(); return;
}
if (r.active) {
const v = g.encounterView(); if (!v) return autoStop('Sự kiện lạ, không đọc được.');
if (v.waiting === 'xu_tri') return autoXuTri();
if (v.waiting === 'enemy_escape') { if (typeof g.choosePursuit !== 'function') return autoStop('Địch bỏ chạy. Mời đạo hữu chọn đuổi theo hay buông tha.');
const want = CFG.san.dichChay === 'duoi' ? 'chase' : 'release'; alog(want === 'chase' ? '🏃 Địch mang thương bỏ chạy: đuổi theo.' : '🕊 Địch mang thương bỏ chạy: buông tha.'); g.choosePursuit(want); return 500; }
if (v.done) { const tail = (v.transcript || []).slice(-4).map((x) => x.text || '').join(' ');
if (AUTO.st && !AUTO.daDem) { const all = (v.transcript || []).map((x) => x.text || '').join('\n'); if (/(^|\n)\s*Đánh bại /.test(all)) AUTO.st.thang++; }
AUTO.daDem = false; g.closeEncounter(); AUTO.hunting = false; AUTO.ht = null;
if (/túi đầy/i.test(tail)) { if (CFG.san.dungTuiDay && !(AUTO.bypass || {}).dungTuiDay) return autoStop('Túi đầy. Dọn túi (bán, cất kho) rồi bấm Bắt đầu lại.', false, 'dungTuiDay'); alog('🎒 Túi đầy: đồ mới được game để riêng chờ xếp lại.'); if (!AUTO.baoTui) { AUTO.baoTui = true; notify('tuiday', 'tuiday|' + Math.floor(r.nam), 'Túi đầy', 'Tự săn vẫn chạy; đồ mới game để riêng chờ xếp lại. Rảnh thì dọn túi.', { open: ['td', 'san'] }); } }
return; }
const ch0 = (v.choices || []).filter((c) => c.available); const clean0 = (x) => String(x || '').replace(/[\ue000-\uf8ff]/g, '');
const bad = ch0.filter((c) => kvBad(ctxNow(), c.text));
if (bad.length && CFG.san.khiVan !== 'ne') return autoStop('Gặp "' + clean0(v.ten || v.id) + '": có lựa chọn ra tay với linh thú hiền (' + bad.map((c) => '"' + clean0(c.text) + '"').join(', ') + '). Theo game, làm vậy có thể bị trừ khí vận và tăng tâm ma. Mod dừng để đạo hữu tự chọn.');
if (bad.length) alog('🕊 Né lựa chọn trừ khí vận: ' + bad.map((c) => '"' + clean0(c.text) + '"').join(', '));
const ch = ch0.filter((c) => !bad.includes(c));
if (AUTO.ht && v.id === AUTO.ht.id) { const H = AUTO.ht;
if (!H.chon) { H.chon = true; const pk = ch.find((c) => H.pick.includes(c.index) && (!c.risk || allowed(c.risk.level)) && !c.xacNhan && !(c.vat || []).length);
if (pk) { alog('🌿 ' + H.ten + ': ' + clean0(pk.text) + (pk.risk ? ' (' + MUC_TEN[pk.risk.level] + ')' : '') + '.'); g.choose(pk.index); return 600; }
const thoi = ch.find((c) => c.thoat && !c.risk) || ch.find((c) => !c.risk && !c.check && /^(thôi|để lại|bỏ đi|thu thần thức|rời đi)/i.test(clean0(c.text)));
if (thoi) { AUTO.htDone['*|' + H.id + '|' + H.k] = r.nam; alog('↩ ' + H.ten + ': lúc này chưa làm được (đang hồi hoặc ngoài màu cho phép), đi tiếp; 1 năm game nữa mới thử lại.'); g.choose(thoi.index); return 500; } }
const fight = ch.filter((c) => c.risk && allowed(c.risk.level)).sort((p, q) => MUC_BAC[p.risk.level] - MUC_BAC[q.risk.level])[0];
if (fight) { alog('⚔ ' + H.ten + ': ' + clean0(fight.text) + ' (' + MUC_TEN[fight.risk.level] + (fight.risk.enemy ? ', ' + fight.risk.enemy : '') + ').'); g.choose(fight.index); return 600; }
AUTO.ht = null; }
if (AUTO.hunting && /truy_tim_yeu|san_yeu|hang/.test(v.id)) {
const f = ch.find((c) => c.risk && allowed(c.risk.level));
if (f) { alog('🐾 ' + String(f.text).replace(/[\ue000-\uf8ff]/g, '') + ' (' + MUC_TEN[f.risk.level] + ')'); g.choose(f.index); return; }
const any = ch.find((c) => c.risk); return autoStop('Con yêu thú này ở mức ' + (any ? MUC_TEN[any.risk.level] : 'không rõ') + ', ngoài màu bạn cho phép. Mod không đánh.');
}
const clean = (x) => String(x || '').replace(/[\ue000-\uf8ff]/g, '');
if (Date.now() - (AUTO.danhTraT || 0) < 8000) { AUTO.danhTraT = 0; const f = ch.filter((c) => c.risk).sort((p, q) => MUC_BAC[p.risk.level] - MUC_BAC[q.risk.level])[0];
if (f && allowed(f.risk.level)) { alog('⚔ Đánh trả: ' + clean(f.text) + ' (' + MUC_TEN[f.risk.level] + ').'); g.choose(f.index); return 600; }
return autoStop('Bị đuổi bởi kẻ mạnh hơn (' + (f ? MUC_TEN[f.risk.level] : 'không rõ sức') + '): không đánh trả. Đi xa hoặc vào thành giúp mình, xong mod tự săn tiếp.'); }
if (CFG.san.gapBienCo !== 'dung') {
const lui = ch.find((c) => c.thoat && !c.risk && !c.canhBao && !(c.vat || []).length && !c.xacNhan);
if (lui) { alog('↩ Gặp "' + clean(v.ten || v.id) + '": chọn "' + clean(lui.text) + '" (rút lui an toàn).'); g.choose(lui.index); return; }
if (ch.length && ch.every((c) => c.risk)) { const best = ch.filter((c) => allowed(c.risk.level)).sort((p, q) => MUC_BAC[p.risk.level] - MUC_BAC[q.risk.level])[0];
if (best) { alog('⚔ Gặp "' + clean(v.ten || v.id) + '": buộc giao chiến, chọn trận nhẹ nhất "' + clean(best.text) + '" (' + MUC_TEN[best.risk.level] + ').'); g.choose(best.index); return; } }
}
{ const k = chonHeLo(v, ch); if (k) { const lk = v.id + '|' + k.c.index; AUTO.lap = AUTO.lap || {}; if ((AUTO.lap[lk] = (AUTO.lap[lk] || 0) + 1) <= 6) { alog('🔮 "' + clean(v.ten || v.id) + '": chọn "' + clean(k.c.text) + '" (' + k.why + ').'); g.choose(k.c.index); return 600; } } }
return autoStop('Gặp biến cố "' + clean(v.ten || v.id) + '": lựa chọn nào cũng có hại hoặc chưa rõ. Xử lý xong mod tự săn tiếp.');
}
if (r.bienCo) return autoStop('Có biến cố đang chờ.');
if (r.truyDuoi && typeof g.turnOnPursuer === 'function' && !yen(() => g.turnBackBlock(), 'x') && AUTO.danhTra !== r.nam) { AUTO.danhTra = r.nam; AUTO.danhTraT = Date.now(); alog('↩ Bị ' + (yen(() => r.truyDuoi.ten || r.truyDuoi.enemyId) || 'kẻ lạ') + ' đuổi: quay lại đánh trả.'); g.turnOnPursuer(); return 500; }
if (r.truyDuoi) return autoStop('Đang bị truy đuổi sau khi bỏ chạy. Mời đạo hữu tự xử lý (đi xa, vào thành, hoặc đánh).');
if (CFG.san.catCho !== false && typeof g.catDoCho === 'function') { const ids = Object.keys(nv.choCat || {}); const kk = Math.floor(r.nam * 12) + '|' + ids.length + '|' + Object.keys(nv.tuiDo || {}).length;
if (ids.length && AUTO.catKey !== kk) { AUTO.catKey = kk; for (const id of ids) safe(() => g.catDoCho(id)); const con = Object.keys(TT.state().run.nhanVat.choCat || {}).length; if (con < ids.length) { alog('📦 Cất ' + (ids.length - con) + ' món chờ cất vào túi.'); return 300; } } }
if (CFG.san.banTiem && !BAN.on && (AUTO.baoTui || Object.keys(nv.choCat || {}).length) && r.nam - (AUTO.banT ?? -9) > 1) { banStart('san'); return 300; }
if (BAN.on) { const w = banStep(); if (w) return w; if (BAN.on) return 1000; }
if (Number(nv.thuongThe) > 0 && CFG.san.anDan && CFG.san.anDan !== 'tat') { const p = danHoi(nv); const kk = Math.floor(r.nam * 12) + '|' + nv.thuongThe;
if (p && AUTO.anKey !== kk) { AUTO.anKey = kk; alog('💊 Bị thương: ăn ' + p.ten + ' (phẩm ' + p.pc + ').'); safe(() => G().useItem(p.id)); return 600; } }
if (Number(nv.thuongThe) > 0 && CFG.san.bqThuong !== false && AUTO.bqKey !== Math.floor(r.nam * 12) + '|' + nv.thuongThe) { AUTO.bqKey = Math.floor(r.nam * 12) + '|' + nv.thuongThe;
const need = safe(() => fn('kernel/time', 'namLanhHet')(nv), 0) || 0; if (need > 0 && beQuanTho(Math.max(1 / 12, need / 1.5 + 0.03), 'dưỡng thương')) return 800; }
if (CFG.san.dungThuong && !BY.dungThuong && Number(nv.thuongThe) > 0) return autoStop('Đang bị thương. Chữa thương rồi săn tiếp.', false, 'dungThuong');
const max = safe(() => fn('character/character', 'thoNguyenToiDa')(nv), null);
if (max && !BY.thoMin && max - nv.tuoi < (Number(CFG.san.thoMin) || 0)) return autoStop('Thọ còn dưới ' + CFG.san.thoMin + ' năm.', false, 'thoMin');
if (canDotPhaLon(nv)) { if (CFG.san.dungDotPha && !BY.dungDotPha) return autoStop('Đủ tu vi đột phá cảnh giới lớn: lo đột phá trước.', false, 'dungDotPha');
if (!AUTO.warnFull) { AUTO.warnFull = true; alog('⚠ Tu vi đã đầy, đủ đột phá cảnh giới lớn. Săn tiếp chỉ được linh thạch, đồ rơi.');
notify('tvday', 'tvday|' + nv.canhGioi + '|' + Math.floor(r.nam), 'Tu vi đã đầy', 'Đủ đột phá cảnh giới lớn. Tự săn vẫn chạy (chỉ được linh thạch, đồ rơi, khí vận); lo đột phá khi tiện.', { open: ['tl', 'mt'] }); toast('⚠ Tu vi đã đầy: săn tiếp chỉ được linh thạch và đồ rơi.'); } }
{ const llMax = safe(() => fn('progress/lich_luyen', 'lichLuyenToiDa')(Number(nv.canhGioi) || 0), null); const llDay = typeof llMax === 'number' && typeof nv.lichLuyen === 'number' && nv.lichLuyen >= llMax - 0.01;
if (llDay && CFG.san.llDay === 'dung' && !BY.llDay) return autoStop('Lịch luyện đã đầy: săn tiếp chỉ còn được đồ. Bế quan để đổi ra tu vi rồi săn tiếp.', false, 'llDay');
if (llDay && (CFG.san.llDay || 'bq') === 'bq' && !canDotPhaLon(nv) && !(Number(nv.binhCanh) > 0) && AUTO.llKey !== Math.floor(r.nam / 2)) { AUTO.llKey = Math.floor(r.nam / 2);
const mx = safe(() => fn('character/character', 'thoNguyenToiDa')(nv), null); const yn = safe(() => g.chuanBiBeQuan({ nam: 10, dan: [] }).nextRealmYears, null); const y = Math.min(10, typeof yn === 'number' && isFinite(yn) && yn > 0.1 ? yn : 10);
if ((!mx || mx - nv.tuoi - y >= mx * 0.2) && beQuanTho(y, 'lịch luyện đầy, đổi ra tu vi')) return 800; } }
if (Number(CFG.san.dungLT) > 0 && !BY.dungLT && (Number(nv.linhThach) || 0) >= Number(CFG.san.dungLT)) return autoStop('Đã có đủ ' + num(CFG.san.dungLT) + ' linh thạch.', false, 'dungLT');
if (AUTO.n >= (Number(CFG.san.toiDa) || 60)) return autoStop('Đã săn đủ ' + AUTO.n + ' lần theo cài đặt.', false, 'toiDa');
const conSan = !yen(() => g.targetHuntBlock(), 'x') && (yen(() => g.huntTargets(), []) || []).some((t) => allowed(yen(() => g.huntRisk(t.id, !!CFG.san.dauDan)?.level)) && !(AUTO.skipEnemy || {})[t.id] && !(CFG.san.boQua || {})[t.id]);
if (!conSan && !AUTO.baoTui && !(Number(nv.thuongThe) > 0) && CFG.san.ht && CFG.san.ht.bat !== false && typeof g.chooseActivity === 'function') { const cx0 = ctxNow(); const hd = cx0 ? htViecHere(cx0) : [];
for (const [id, k, pick, ten] of HT_VIEC) { if (!htBat(k) || !hd.some((h) => h.id === id)) continue; const key = r.viTri + '|' + id + '|' + k; const t0 = AUTO.htDone[key]; if (t0 !== undefined && r.nam - t0 < 3) continue; const tg = AUTO.htDone['*|' + id + '|' + k]; if (tg !== undefined && r.nam - tg < 1) continue;
AUTO.htDone[key] = r.nam; if (r.oNoi !== r.viTri) safe(() => g.reopenPlace());
if (!safe(() => { g.chooseActivity(id); return true; }, false)) continue; AUTO.ht = { id, pick, ten, k, chon: false }; alog('🌿 ' + ten + ' ở ' + placeName(cx0, r.viTri) + '.'); return 600; } }
const block = g.targetHuntBlock();
if (!block) {
const cx = ctxNow();
const T = (g.huntTargets() || []).map((t) => ({ ...t, lv: safe(() => g.huntRisk(t.id, !!CFG.san.dauDan)?.level, null), cg: enemyCg(cx, t.id) }))
.filter((t) => allowed(t.lv) && !(CFG.san.boQua || {})[t.id] && !(AUTO.skipEnemy || {})[t.id] && !(CFG.san.boHac !== false && laHien(cx, t.id, t.ten)) && (CFG.san.capMode === 'san' || capOk(t.cg)));
if (T.length) {
T.sort((x, y) => (MUC_BAC[x.lv] - MUC_BAC[y.lv]) || ((y.cg ?? 0) - (x.cg ?? 0)) || ((CFG.san.dauDan ? x.apexMonths - y.apexMonths : x.months - y.months)));
const t = T[0]; AUTO.hunting = true; AUTO.n++;
if (CFG.san.capMode === 'tu' && AUTO.base === null && t.cg !== null) { AUTO.base = t.cg; alog('📏 Lấy mốc cấp quái: ' + realmName(t.cg, 0).replace(/ Sơ kỳ$/, '') + '. Chỉ săn quái chênh tối đa 1 cảnh giới.'); }
alog('🔎 Lần ' + AUTO.n + ': lần theo ' + (CFG.san.dauDan ? 'hang đầu đàn ' : '') + t.ten + ' ở ' + safe(() => G().readCtx ? placeName(ctxNow(), r.viTri) : r.viTri, r.viTri) + ' (' + MUC_TEN[t.lv] + ', ~' + yrs((CFG.san.dauDan ? t.apexMonths : t.months) / 12) + ').');
g.targetedHunt(t.id, !!CFG.san.dauDan); return 600;
}
AUTO.tired[r.viTri] = r.nam;
}
const ctx = ctxNow(); if (!ctx) return autoStop('Không đọc được bản đồ.');
let best = null; let hoiSom = null; const goc = AUTO.origin || r.viTri;
const conLuot = (slot) => { const t = (ctx.run.sanYeu || {})[slot]; return t ? 3 - Math.max(0, t[0] - (ctx.run.nam - t[1]) / 2) : 3; };
const me = Number(nv.canhGioi) || 0; const C0 = [];
for (const slot of ctx.run.daKhamPha) { const inf = safe(() => ctx.world.info(slot), null); if (!inf || !inf.diaDanh || !inf.diaDanh.hoang_da) continue;
const lv = regionLevel(ctx, slot); if (!allowed(lv)) continue; if (typeof inf.capNen === 'number' && inf.capNen < me - 1) continue;
const yo = slot === goc ? 0 : travelBetween(ctx, goc, slot); if (yo === null) continue; C0.push({ slot, yo, inf }); }
C0.sort((a, b) => a.yo - b.yo); const vong = C0.slice(0, Math.max(1, Number(CFG.san.soVung) || 8));
for (const x of vong) { const slot = x.slot; if (slot === r.viTri) continue; const tired = AUTO.tired[slot]; if (tired !== undefined && r.nam - tired < hoiSan()) continue;
if (safe(() => g.travelBlockReason(slot), null)) continue;
const cl = conLuot(slot); if (cl < 1) { const cho = (1 - cl) * 2; if (hoiSom === null || cho < hoiSom) hoiSom = cho; continue; }
const y = travelY(ctx, slot); if (y === null) continue; const gd = (AUTO.ganDay || []).includes(slot) && cl < 3; const dd = Math.floor(cl) * Math.floor(cl) / (y + 0.25) - ((MUC_BAC[regionLevel(ctx, slot)] || 0) > 0 ? 0.3 : 0) - (gd ? 9 : 0);
if (!best || dd > best.dd) best = { slot, y, yo: x.yo, dd, ten: x.inf.ten }; }
if (!best) for (const x of C0.slice(vong.length)) { if (x.slot === r.viTri || conLuot(x.slot) < 1 || safe(() => g.travelBlockReason(x.slot), null)) continue; const tired = AUTO.tired[x.slot]; if (tired !== undefined && r.nam - tired < hoiSan()) continue; const y = travelY(ctx, x.slot); if (y === null || y > 1) continue; best = { slot: x.slot, y, yo: x.yo, ten: x.inf.ten }; break; }
if (!best) return autoStop('Đã săn cạn ' + vong.length + ' vùng quanh chỗ bắt đầu' + (hoiSom !== null ? ' (vùng gần nhất hồi lượt sau ~' + yrs(hoiSom) + ', bế quan chờ rồi bấm Bắt đầu lại)' : '') + (CFG.san.capMode !== 'tat' ? ', cấp quái ' + capText() : '') + (Object.keys(CFG.san.boQua || {}).length ? ', trừ con đã đánh dấu Không đánh' : '') + '. Có thể đã săn cạn: đổi màu, nới khu vực hoặc bắt đầu ở chỗ khác.');
alog('🚶 Đi tới ' + best.ten + ' (' + MUC_TEN[regionLevel(ctx, best.slot)] + ', ' + yrs(best.y) + ').'); AUTO.prevSlot = r.viTri; AUTO.ganDay = [r.viTri].concat(AUTO.ganDay || []).slice(0, 4); AUTO.lastSlot = best.slot; g.travelTo(best.slot); return 700;
}
function chonHeLo(v, ch) { const ct = safe(() => ctxNow().content, null); if (!ct) return null; const def = safe(() => ct.encounters.get(v.id), null); const defs = def ? safe(() => choiceDefs(def), []) : [];
const sach = (x) => String(x || '').replace(/<[^>]*>/g, '').replace(/[\ue000-\uf8ff]/g, '').trim(); const vars = safe(() => TT.state().run.active?.vars, null) || {}; const cg = safe(() => runNow().nhanVat.canhGioi, 0) || 0;
const L = []; for (const c of ch) { if (c.xacNhan || (c.vat || []).length || c.canhBao) continue; const d0 = defs.find((x) => x.re.test(sach(c.text))); const pl = safe(() => phanLoaiLC(ct, d0 ? d0.o : null, vars, cg, c.available, c.risk && c.risk.level), null); if (!pl) continue;
const hai = pl.dong.some((x) => x[0] === 'hai'); if (c.risk && c.risk.level && c.risk.level !== 'an_toan' && c.risk.level !== 'ngang_suc') pl.manh = true; const p = c.chance && EV_API.tiLeThat ? safe(() => EV_API.tiLeThat(c), null) : null; const chac = p === null || p >= 0.6;
if (c.risk) { if (allowed(c.risk.level) && !pl.manh) L.push({ c, d: (pl.tier === 'kc' ? 30 : pl.tier === 'loi' ? 20 : 10) - (MUC_BAC[c.risk.level] || 0), why: 'đánh thắng được' + (pl.tier === 'kc' || pl.tier === 'loi' ? ', có thưởng' : '') }); continue; }
if (hai || !chac) continue; if (pl.tier === 'kc') L.push({ c, d: 40, why: 'lợi lớn' }); else if (pl.tier === 'loi') L.push({ c, d: 25, why: 'có lợi' }); else if (c.thoat) L.push({ c, d: 1, why: 'rút lui an toàn' }); else if (pl.tier === 'trong') L.push({ c, d: 0, why: 'không hại' }); }
L.sort((a, b) => b.d - a.d); return L[0] || null; }
function autoXuTri() {
const g = G(); const want = CFG.san.xuTri || 'hoi';
if (want === 'hoi' || typeof g.xuTri !== 'function') return autoStop('Thắng tu sĩ: mời đạo hữu chọn cách xử trí kẻ bại trận (cài đặt đang là "Hỏi tôi").');
const o = (safe(() => g.cachXuTri(), []) || []).find((x) => x.id === want);
if (!o) return autoStop('Thắng tu sĩ, nhưng lúc này game không cho "' + XU_TEN[want] + '". Mời đạo hữu tự chọn.');
if (o.canhBao) return autoStop('Thắng tu sĩ. "' + XU_TEN[want] + '" sẽ kéo theo: ' + o.canhBao + '. Mod dừng để đạo hữu tự quyết.');
alog('⚖ Xử trí kẻ bại trận: ' + XU_TEN[want] + '.'); if (AUTO.st) AUTO.st.xuTri++; g.xuTri(want); return 500;
}
function autoFlee(lyDo) {
const ld = lyDo || 'Trận dự đoán thua'; const A = C('combat/actions'); const g = G(); const c = safe(() => g.readCtx(), null); const t = c?.run?.tran;
if (!t || CFG.san.chay !== 'tu' || !A.giaBoChay) return autoStop('Game dự đoán THUA trận này. Mời đạo hữu tự xử lý (nút Bỏ chạy trong trận).');
const blk = safe(() => A.escapeBlock(t), null); if (blk) return autoStop('Không thể bỏ chạy: ' + blk + '. Mời đạo hữu tự xử lý ngay!');
const greed = safe(() => A.escapeGreed(t), 'all'); const cost = safe(() => A.giaBoChay(t), null); if (!cost) return autoStop('Không đọc được giá bỏ chạy. Mời đạo hữu tự xử lý.');
const nv = c.run.nhanVat; const lt = Math.max(0, (t.ta.linhThach ?? nv.linhThach) - (t.ta.linhThachMat || 0));
const chance = (nem) => safe(() => A.tiLeThoatNem(t, nem, c.content), 0);
const go = (nem, msg) => { if (AUTO.st) AUTO.st.chay++; alog('🏃 ' + msg); feed('🏃 ' + msg); g.hanhDongTran({ loai: 'bo_chay', gia: 'nem_do', nem }); return 500; };
if (greed === 'all' && lt >= cost.linhThach && chance({ linhThach: cost.linhThach }) >= 1) return go({ linhThach: cost.linhThach }, ld + ': ném ' + num(cost.linhThach) + ' linh thạch để thoát (chắc thoát 100%).');
if (greed !== 'none') {
const locked = new Set(nv.lockedItems || []); const items = Object.entries(t.ta.tui || {}).map(([id, n]) => ({ id, n: Math.floor(n), it: c.content.items.get(id) }))
.filter((x) => x.n > 0 && x.it && x.it.gia > 0 && !locked.has(x.id) && (x.it.pham_cap ?? 2) < 5 && !x.it.thuoc && x.it.loai !== 'lenh_bai').sort((p, q) => p.it.gia - q.it.gia);
const nem = { items: {} }; let val = 0; if (greed === 'all' && lt > 0) { nem.linhThach = Math.min(lt, cost.linhThach); val = nem.linhThach; }
for (const x of items) { if (val >= cost.linhThach) break; const need = Math.ceil((cost.linhThach - val) / x.it.gia); const k = Math.min(x.n, need); nem.items[x.id] = k; val += k * x.it.gia; }
if (val >= cost.linhThach && chance(nem) >= 1) { const ds = Object.entries(nem.items).map(([id, k]) => itemName(c, id) + ' ×' + k).join(', ');
return go(nem, ld + ': ném ' + (nem.linhThach ? num(nem.linhThach) + ' linh thạch' + (ds ? ' + ' : '') : '') + ds + ' để thoát (chắc thoát 100%).'); }
}
if (lyDo) return autoStop(lyDo + ': bỏ chạy cần đốt thọ (huyết độn), mod không làm. Mời đạo hữu tự đánh tay hoặc tự chọn.', false, 'khongToc');
const max = safe(() => fn('character/character', 'thoNguyenToiDa')(nv), null); const con = max ? max - nv.tuoi : null;
AUTO.on = false; clearTimeout(AUTO.timer); autoBadge();
const why = greed === 'none' ? 'Đối phương (quỷ, thi hoặc yêu vương) không nhận linh thạch hay đồ' : 'Linh thạch và đồ rẻ không đủ ' + num(cost.linhThach) + ' giá trị để chắc thoát';
alog('⚠ ' + why + '. Hỏi đạo hữu có huyết độn không.'); feed('⚠ Tự săn: trận dự đoán thua. ' + why + '.');
const w = WIN.el; if (w) w.style.display = 'none';
Promise.resolve(safe(() => TT.ui.confirm({ title: '⚠ Trận dự đoán THUA', text: why + '. Đường thoát còn lại: Huyết độn, đốt ' + cost.nam + ' năm thọ nguyên' + (con !== null ? ' (thọ còn ' + Math.floor(con) + ' năm)' : '') + '. Không đồng ý thì mod dừng để đạo hữu tự đánh hoặc tự chọn cách khác.', ok: 'Đốt ' + cost.nam + ' năm thọ để thoát' }), false)).then((ok) => {
if (w && WIN.el === w) w.style.display = 'flex';
if (ok) { try { G().hanhDongTran({ loai: 'bo_chay', gia: 'huyet_don' }); if (AUTO.st) AUTO.st.chay++; alog('🩸 Đạo hữu chọn huyết độn: đốt ' + cost.nam + ' năm thọ để thoát.'); } catch (e) { note(e); } AUTO.why = 'Đã huyết độn thoát trận. Kiểm tra thương thế rồi bấm Bắt đầu lại.'; }
else AUTO.why = 'Trận dự đoán thua, đạo hữu tự xử lý.';
safe(autoSync);
});
}
const RR = { busy: false, tried: 0, found: null, stop: false, log: [], mau: null, mauBusy: false, vua: null, noi: '', loi: '', ly: '' };
const HE_TEN = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ', loi: 'Lôi', bang: 'Băng', phong: 'Phong', am: 'Ám' };
const lcList = (ctx) => [...(ctx.content.linhCan?.values?.() || [])].sort((x, y) => (y.toc_do || 0) - (x.toc_do || 0));
const rrMatch = (nv) => { const R0 = CFG.reroll; const lc = nv.linhCan || {}; const he = lc.he || [];
if (R0.pham.length && !R0.pham.includes(lc.pham)) return false;
if (R0.he.length) { const m = R0.heMode;
if (m === 'du' && !R0.he.every((h) => he.includes(h))) return false;
if (m === 'chi' && !(he.length && he.every((h) => R0.he.includes(h)))) return false;
if (m === 'co' && !he.some((h) => R0.he.includes(h))) return false; }
if (R0.tc.length && !R0.tc.includes(nv.theChat)) return false; return true; };
const rrDesc = (ctx, nv) => { const d = ctx.content.linhCan.get('linh_can.' + nv.linhCan?.pham); const tc = safe(() => ctx.content.theChat.get(nv.theChat), null);
return (d?.ten || nv.linhCan?.pham || '?') + ' (' + (nv.linhCan?.he || []).map((h) => HE_TEN[h] || h).join('–') + ') · ' + (tc?.ten || nv.theChat || '?'); };
const rrOpts = () => { const r = runNow(); return r ? { difficulty: r.difficulty, gioiTinh: r.nhanVat.gioiTinh } : { difficulty: CFG.reroll.doKho || 'normal', gioiTinh: CFG.reroll.gioiTinh || 'nam' }; };
const rrYoung = (r) => !r || (((r.nam - (r.namBatDau ?? r.nam)) <= 1 / 365) && !r.tran);
const rrMake = (kr, opts0) => { const seed = safe(() => kr.newRunSeed(), null) ?? Math.floor(Math.random() * 2 ** 31);
let run = null; try { run = kr.createRun(TT.game.env, structuredClone(TT.state().meta), { ...opts0, seed }); } catch (e) { RR.loi = String((e && e.message) || e); return null; }
if (!run) RR.loi = 'game không trả kiếp thử'; return run ? { seed, nv: run.nhanVat, opts: { ...opts0, seed } } : null; };
// Mọi kiếp thử ra cùng một linh căn / thể chất trái yêu cầu: có thứ cố định nó (Thiên mệnh ở Bến Vong Xuyên đã mở và trả điểm,
// hay mod khác). Game bỏ qua lựa chọn Thiên mệnh chưa mở nên không đoán trước bằng meta, chỉ xét kết quả thật.
const rrCoDinh = (ctx, n, pham, tc) => { const R0 = CFG.reroll; if (n < 20) return ''; const ly = [];
if (pham.size === 1 && R0.pham.length && !R0.pham.includes([...pham][0])) ly.push('linh căn ' + (ctx.content.linhCan.get('linh_can.' + [...pham][0])?.ten || [...pham][0]));
if (tc.size === 1 && R0.tc.length && !R0.tc.includes([...tc][0])) ly.push('thể chất ' + (safe(() => ctx.content.theChat.get([...tc][0])?.ten, null) || [...tc][0]));
return ly.length ? 'Cả ' + n + ' kiếp thử đều ra ' + ly.join(', ') + ': có thứ đang cố định cho mọi kiếp mới (thường là Thiên mệnh đã chọn ở Bến Vong Xuyên). Bỏ chọn ở đó hoặc đổi yêu cầu rồi roll lại.' : ''; };
const rrLyLoi = (loi) => 'Game không tạo được kiếp thử: ' + String(loi).replace(/[.\s]+$/, '') + '.' + (/điểm luân hồi/i.test(loi) ? ' Thiên mệnh đã chọn ở Bến Vong Xuyên tốn nhiều điểm luân hồi hơn số đang có: bỏ bớt lựa chọn rồi roll lại.' : /quyền/i.test(loi) ? ' Thiên mệnh có lựa chọn chưa mở quyền: bỏ chọn ở Bến Vong Xuyên rồi roll lại.' : '');
async function rerollFind(ctx, after) {
const kr = C('kernel/run'); if (!kr.createRun) { toast('Bản game này thiếu hàm tạo kiếp.'); return; }
const opts0 = rrOpts(); RR.tried = 0; RR.found = null; RR.stop = false; RR.loi = ''; RR.ly = ''; RR.vua = null;
RR.busy = true; const max = Math.max(1, Math.min(5000, Number(CFG.reroll.toiDa) || 200)); let hongLien = 0, soDuoc = 0; const phamRa = new Set(), tcRa = new Set();
while (RR.tried < max && !RR.stop) {
for (let k = 0; k < 6 && RR.tried < max; k++) {
const x = rrMake(kr, opts0); RR.tried++; CFG.reroll.tong++;
if (!x) { hongLien++; RR.log.unshift({ n: CFG.reroll.tong, t: '✖ không tạo được kiếp thử: ' + RR.loi, ok: false }); if (RR.log.length > 40) RR.log.pop();
if (hongLien >= 5) { RR.ly = rrLyLoi(RR.loi); RR.stop = true; break; } continue; }
hongLien = 0; soDuoc++; phamRa.add(x.nv.linhCan?.pham); tcRa.add(x.nv.theChat); const ok = rrMatch(x.nv);
RR.log.unshift({ n: CFG.reroll.tong, t: rrDesc(ctx, x.nv), ok }); if (RR.log.length > 40) RR.log.pop();
if (ok) { RR.found = { ...x, def: ctx.content.linhCan.get('linh_can.' + x.nv.linhCan?.pham) }; break; }
}
if (RR.found) break; if (!RR.ly && (RR.ly = rrCoDinh(ctx, soDuoc, phamRa, tcRa))) RR.stop = true; safe(after); await tick();
}
RR.busy = false; saveCfg(); act('thử tư chất ' + RR.tried + ' lần' + (RR.found ? ', đạt' : '')); safe(after);
if (RR.found && CFG.reroll.tuVao !== false && rrYoung(runNow()) && !document.querySelector('.mo-dau.chuyen')) { rerollApply(true); safe(after); }
}
const rrNoi = (ctx) => { const R0 = CFG.reroll; const LC = lcList(ctx).map((x) => x.id.slice(9));
if (R0.pham.length) { const idx = Math.max(...R0.pham.map((p) => LC.indexOf(p))); const ke = LC.slice(idx + 1).find((p) => !R0.pham.includes(p)); if (ke) { R0.pham.push(ke); saveCfg(); return 'thêm ' + (ctx.content.linhCan.get('linh_can.' + ke)?.ten || ke); } }
if (R0.he.length && R0.heMode !== 'co') { R0.heMode = 'co'; saveCfg(); return 'hệ: có ít nhất 1'; }
if (R0.tc.length) { R0.tc = []; saveCfg(); return 'bỏ yêu cầu thể chất'; }
if (R0.he.length) { R0.he = []; saveCfg(); return 'bỏ yêu cầu hệ'; }
return ''; };
async function rerollSample(ctx, after) {
const kr = C('kernel/run'); if (!kr.createRun || RR.mauBusy) return; RR.mauBusy = true; const opts0 = rrOpts(); const list = [];
for (let i = 0; i < 300; i++) { const x = rrMake(kr, opts0); if (x) list.push({ linhCan: x.nv.linhCan, theChat: x.nv.theChat }); if (i % 10 === 9) { RR.mau = { list: list.slice(), done: i + 1 }; safe(after); await tick(); } }
RR.mau = { list, done: 300 }; RR.mauBusy = false; act('ước tính tư chất'); safe(after);
}
function rerollApply(tuDong) {
if (!RR.found) return;
const f = RR.found; const c = ctxNow() || { content: TT.game.env.content };
if (!runNow() && document.querySelector('.mo-dau.chuyen')) { toast('Game đang chuyển cảnh, đợi 1–2 giây rồi bấm lại.'); act('chờ chuyển cảnh'); return; }
const vao = () => { try { const n0 = RR.tried; TT.game.newRun(f.opts); const d = rrDesc(c, f.nv); act('áp tư chất mới');
const nv2 = safe(() => TT.state().run.nhanVat, null); const khop = nv2 && nv2.theChat === f.nv.theChat && nv2.linhCan?.pham === f.nv.linhCan?.pham && (nv2.linhCan?.he || []).join() === (f.nv.linhCan?.he || []).join();
if (nv2 && !khop) { toast('Đã vào kiếp nhưng tư chất thật khác bản roll (' + rrDesc(c, nv2) + '). Game có thể vừa đổi cách tạo kiếp, báo Mèo giúp.'); act('roll lệch tư chất'); }
RR.log.unshift({ n: CFG.reroll.tong, t: '▶ Đã vào kiếp mới: ' + d, ok: true }); RR.vua = { d, n: n0 }; feed('Luân Hồi: vào kiếp với ' + d + ' (thử ' + n0 + ' lần)');
toast('Đã vào kiếp mới: ' + d + '.'); RR.found = null; CTX_RUN = null; } catch (e) { note(e); toast('Không tạo được kiếp mới: ' + (e.message || e)); } };
if (tuDong || !runNow()) return vao();
const w = WIN.el; if (w) w.style.display = 'none';
Promise.resolve(safe(() => TT.ui.confirm({ title: 'Bắt đầu kiếp mới với tư chất này?', text: rrDesc(c, f.nv) + '. Kiếp đang chơi sẽ bị thay bằng kiếp mới (giống bấm Kiếp mới của game).', ok: 'Bắt đầu' }), false)).then((ok) => {
if (w && WIN.el === w) w.style.display = 'flex'; if (ok) vao(); });
}
const NGHE = { luyen_dan: '⚗ Luyện đan', che_phu: '📜 Chế phù', luyen_bao: '🔨 Luyện bảo', tran_phap: '🧭 Trận pháp' };
const NGUON_DP = { pho_bien: 'phổ biến: thường bán ở tiệm sách, phường thị', tong_mon: 'tông môn truyền dạy', hiem: 'hiếm: cơ duyên, bí cảnh, đấu giá', bi_truyen: 'bí truyền' };
const ECO = () => C('balance/economy');
const SHOP = { key: '', busy: false, idx: null, done: 0, total: 0 };
const KM_GIU = { k: '', tom: null, out: null, KQ: null };
const RUI = { k: '', m: new Map() };
const ruiRo = (id, dd) => { const r = runNow(); const k = (r ? seedKey() + '|' + r.viTri + '|' + Math.floor((r.nam || 0) * 12) + '|' + (r.nhanVat?.canhGioi ?? '') + (r.nhanVat?.tieuCanhGioi ?? '') : ''); if (k !== RUI.k) { RUI.k = k; RUI.m.clear(); }
const kk = id + '|' + (dd ? 1 : 0); if (!RUI.m.has(kk)) RUI.m.set(kk, safe(() => G().huntRisk(id, dd)?.level, null)); return RUI.m.get(kk); };
async function buildShopIndex(ctx, after) {
const key = seedKey() + '|' + Math.floor(ctx.run.nam); if (SHOP.key === key && SHOP.idx) return; if (SHOP.busy) { if (after) (SHOP.cho = SHOP.cho || []).push(after); return; }
const D = C('encounter/director'); const M = C('encounter/shop/market'); if (!D.matchesPlace || !M.shopItemsAt) return;
SHOP.busy = true; await tick(); await tick(); const idx = new Map(); const shops = [...ctx.content.encounters.values()].filter((e) => e.kind === 'cua_hang');
const slots = ctx.run.daKhamPha.slice(); SHOP.total = slots.length; SHOP.done = 0; SHOP.t0 = performance.now();
for (let i = 0; i < slots.length; i++) {
const s0 = slots[i];
for (const e of shops) { if (!safe(() => D.matchesPlace(ctx, e, s0), false)) continue;
for (const it of safe(() => M.shopItemsAt(ctx, [e.id], s0), []) || []) { if (!idx.has(it)) idx.set(it, []); idx.get(it).push({ ten: e.ten, slot: s0, dg: !!e.dau_gia || /đấu giá/i.test(e.ten || ''), rong: / rong$/i.test(e.ten || '')  }); } }
SHOP.done = i + 1; if (performance.now() - SHOP.t0 > 8) { await new Promise((r) => ranh(r, 400)); SHOP.t0 = performance.now(); }
}
SHOP.idx = idx; SHOP.key = key; SHOP.busy = false; act('chỉ mục kệ hàng: ' + idx.size + ' món'); if (after) safe(after); for (const f of (SHOP.cho || []).splice(0)) safe(f);
}
const GRADE_RULE = (it) => { const p = it?.pham_cap ?? 0; return p <= 5 ? 'Theo luật game, món ' + (PHAM[p] || '') + ' phẩm (tới Thiên phẩm) có thể lên kệ tiệm thường như Phường thị tu sĩ, Tiệm tạp hóa… nếu đúng loại hàng của tiệm.'
: p === 6 ? 'Theo luật game, Tiên phẩm chỉ lên kệ Phân hội Vạn Bảo, tiệm ở kinh đô hoặc đại tông môn; ngoài ra là đấu giá, cơ duyên.' : 'Theo luật game, phẩm này không lên kệ tiệm thường: chỉ có qua đấu giá, cơ duyên, bí cảnh.'; };
const whereBuy = (ctx, id, max) => { const l = SHOP.idx?.get(id) || []; return l.map((x) => ({ ...x, y: travelY(ctx, x.slot) })).sort((p, q) => (p.y ?? 1e9) - (q.y ?? 1e9)).slice(0, max || 3); };
const whereBuyText = (ctx, id) => { const w = whereBuy(ctx, id, 3); return w.length ? '🏪 ' + w.map((x) => x.ten + (x.rong ? ' (lưu động)' : '') + ' · ' + placeName(ctx, x.slot) + (x.y !== null ? ' (' + (x.y === 0 ? 'tại đây' : yrs(x.y)) + ')' : '')).join(' · ') : null; };
function kyNghe(a, ctx) { const LC = C('progress/luyen_che'); const NG = LC.NGHE; const BN = LC.BAC_NGHE; const nv = ctx.run.nhanVat; if (!NG || !Array.isArray(BN)) return;
const CS = { than_thuc: 'thần thức', ngo_tinh: 'ngộ tính', dao_tam: 'đạo tâm', can_cot: 'căn cốt', the_chat: 'thể chất', khi_van: 'khí vận' };
const ds = Object.keys(NG).filter((k) => nv.nghe && nv.nghe[k]); if (!ds.length) return;
a.append(fold('ct_nghe', '📈 Kỹ nghệ (' + ds.length + ')', ds.map((k) => (NG[k].ten || k) + ' ' + ((NG[k].tenBac || [])[nv.nghe[k].bac] || '')).join(' · '), (b) => { for (const k of ds) { const d = NG[k]; const x = nv.nghe[k]; const bac = x.bac || 0; const ke = BN[bac + 1];
const t = (d.ten || k) + ': ' + ((d.tenBac || [])[bac] || 'bậc ' + bac) + ' (bậc ' + (bac + 1) + '/' + BN.length + ')';
const du = ke && (x.kinhNghiem || 0) >= ke.kinhNghiem; const mo = ke ? 'Kinh nghiệm ' + num(x.kinhNghiem || 0) + '/' + num(ke.kinhNghiem) + (du ? ' · ✓ đủ, đi thi khảo hạch của game để lên ' : ' · lên ') + ((d.tenBac || [])[bac + 1] || 'bậc kế') + (ke.canhGioi > (nv.canhGioi || 0) ? ' (cần đạt ' + (realmName(ke.canhGioi, 0) || 'cảnh giới ' + ke.canhGioi) + ')' : '') : 'Đã tới bậc cao nhất';
b.append(card(t, mo + ((d.chiSo || []).length ? '\nChỉ số liên quan: ' + d.chiSo.map((c) => CS[c] || c).join(', ') : ''))); } })); }
const DD_MEMO = new Map();
function goiYTruyenTong(ctx, slot, han) {
const nv = ctx.run.nhanVat; const nam = ctx.run.nam; if (!slot || typeof han !== 'number' || (nv.canhGioi || 0) >= 5) return null;
const di = travelY(ctx, slot); if (di === null || di === undefined || di <= 0 || nam + di <= han) return null;
const key = slot + '|' + ctx.run.viTri + '|' + Math.floor(nam * 12) + '|' + Math.round(han * 12); if (DD_MEMO.has(key)) return DD_MEMO.get(key);
const TT = C('world/teleport'); const known = khoHam('world/teleport', 'knownArrays');  const dests = TT.teleportDestinations; const cost = TT.teleportCost; const tf = fn('world/travel', 'travelYears'); const TY = Number(TT.TELEPORT_YEARS) || 0.05;
let best = null;
if (known && dests && tf) { const tu = (b, s2) => safe(() => tf({ ...ctx, run: { ...ctx.run, viTri: b } }, s2), null);
const A = [...new Set(safe(() => known(ctx), []) || [])].map((x) => ({ x, y: travelY(ctx, x) })).filter((o) => o.y !== null && o.y !== undefined).sort((p, q) => p.y - q.y).slice(0, 3);
for (const a of A) for (const d of (safe(() => dests(ctx, a.x), []) || []).slice(0, 40)) { const b = d.slot ?? d; if (b === a.x) continue; const by = tu(b, slot); if (by === null || by === undefined) continue;
const t = a.y + TY + by; if (!best || t < best.t) best = { a: a.x, b, t, phi: typeof d.cost === 'number' ? d.cost : cost ? safe(() => cost(ctx, b, a.x), null) : null }; } }
let r;
if (best && best.t < di - 0.05 && nam + best.t <= han) r = { txt: '🌀 Đi bộ ~' + yrs(di) + ' không kịp hạn. Kịp nếu: tới trận ở ' + placeName(ctx, best.a) + ' → truyền tống tới ' + placeName(ctx, best.b) + ' → đi tiếp, tổng ~' + yrs(best.t) + (typeof best.phi === 'number' ? ' · phí ~' + num(best.phi) + ' linh thạch' : ''), slot: best.a, muc: 'vang' };
else r = { txt: '⛔ Không kịp: đi bộ ~' + yrs(di) + (best ? ', truyền tống nhanh nhất ~' + yrs(best.t) : '') + ', mà hạn chỉ còn ' + yrs(Math.max(0, han - nam)) + '.', slot: null, muc: 'do' };
if (DD_MEMO.size > 200) DD_MEMO.clear(); DD_MEMO.set(key, r); return r;
}
const dongTruyenTong = (ctx, slot, han) => { const r = goiYTruyenTong(ctx, slot, han); if (!r) return null; const l = line(r.txt, r.slot ? goBtn(ctx, r.slot) : null, MUC[r.muc]); l.style.fontSize = '12.5px'; return l; };
function phuTT(ctx) { const tui = ctx?.run?.nhanVat?.tuiDo || {}; const out = [];
for (const [id, n] of Object.entries(tui)) { if (!(n > 0)) continue; const it = ctx.content.items.get(id); const d = (it?.dung || []).find((x) => x && x.dung_truyen_tong_phu); if (d) out.push({ id, n, ten: it.ten, tam: d.dung_truyen_tong_phu.tam, kieu: d.dung_truyen_tong_phu.kieu }); }
return out.sort((p, q) => (q.tam || 0) - (p.tam || 0)); }
async function dungPhuTT(ctx, p) { const chan = safe(() => C('world/teleport').teleportBlocked(ctx), null); if (chan) { toast('🌀 ' + chan); return; }
if (!(await hoiChac('Dùng ' + p.ten + '?', 'Tầm ' + (p.tam || '?') + ' · còn ' + p.n + ' lá. Game sẽ mở màn chọn nơi đến; không chọn thì không mất phù.'))) return;
act('dùng ' + p.ten); WIN.close(); safe(() => G().useItem(p.id)); }
const ranhViec = (ctx) => { const r = ctx?.run; return !!r && !r.active && !r.tran && !r.realmTrip && !r.bienCo && !r.ketThuc; };
function lieuCam(ctx) { const nv = ctx.run.nhanVat; const s = new Set(CFG.watch || []); for (const id of nv.donPhuong || []) { const d = ctx.content.donPhuong?.get?.(id); for (const ci of d?.chu || []) s.add(ci.id); } return s; }
function keHoachAn(ctx, f, cam) { const nv = ctx.run.nhanVat; const ct = ctx.content; const GR = C('familiar/growth'); const FM = C('familiar/familiar');
if (safe(() => GR.isBottleneck(f), false)) return { chan: 'tới bình cảnh, cần tiến hóa/đột phá giai' };
const stone = Number(safe(() => FM.feedStone(f.realm), 0)) || 0; const giu = Math.ceil((nv.linhThach || 0) * (Number(CFG.anGiu ?? 20) / 100));
const L = Object.entries(nv.tuiDo || {}).filter(([id, n]) => n > 0 && !cam.has(id)).map(([id, n]) => ({ id, n, it: ct.items.get(id) }))
.filter((x) => x.it && x.it.cho_an && (x.it.cho_an.loai || []).includes(f.kind) && !x.it.dot_pha && !(x.it.tag || []).includes('di_bao') && safe(() => FM.isTreatItem ? FM.isTreatItem(ct, f, x.id) !== false : true, true))
.sort((p, q) => (p.it.gia || 0) - (q.it.gia || 0));
if (!L.length) return { chan: 'không có liệu hợp (đã chừa đồ đang canh, đan đột phá, nguyên liệu luyện chế)' };
const x = L[0]; let n = x.n; if (stone > 0) n = Math.min(n, Math.floor(Math.max(0, (nv.linhThach || 0) - giu) / stone));
if (n < 1) return { chan: 'giữ ≥ ' + (CFG.anGiu ?? 20) + '% linh thạch nên chưa cho ăn' };
return { id: x.id, n, stone, ten: x.it.ten }; }
function choAn(f, k) { const PT = C('familiar/pet'); const GR = C('familiar/growth'); const FM = C('familiar/familiar');
return G().familiarAct((T) => { const w = safe(() => FM.findFamiliar(T.run.nhanVat, f.id), null) || (T.run.nhanVat.familiars || []).find((y) => y.id === f.id); if (!w) return 'Không thấy con này';
return w.kind === 'linh_thu' && PT.feedPet ? PT.feedPet(T, w, k.id, k.n)?.error : GR.feedFamiliar(T, w, k.id, k.n); }); }
function thuDien(ctx) { const v = ctx.run.noiChon?.[ctx.run.viTri]; if (!v || v.chuNhan !== 'nguoi_choi' || !v.dongPhu) return 'Phải đứng ở động phủ mới thu được';
if (!(v.dongPhu.linhDien || []).some((c) => c.chinNam <= ctx.run.nam)) return 'Chưa có cây chín'; try { G().harvestHerbs(); return null; } catch (e) { return String((e && e.message) || e); } }
let TU_LAM_T = 0;
function tuLamKhiRanh(ctx) { if (!(CFG.tuThu || CFG.tuAn) || !ranhViec(ctx) || AUTO.on || Date.now() - TU_LAM_T < 4000) return; TU_LAM_T = Date.now();
if (CFG.tuThu) { const v = ctx.run.noiChon?.[ctx.run.viTri]; if (v && v.chuNhan === 'nguoi_choi' && v.dongPhu && (v.dongPhu.linhDien || []).some((c) => c.chinNam <= ctx.run.nam)) { const e = thuDien(ctx); act('tự thu linh điền' + (e ? ': ' + e : '')); if (!e) toast('🌾 Đã tự thu linh điền'); return; } }
if (CFG.tuAn) { const cam = lieuCam(ctx); for (const f of ctx.run.nhanVat.familiars || []) { const k = keHoachAn(ctx, f, cam); if (!k.id) continue; const e = safe(() => choAn(f, k), 'lỗi'); act('tự cho ' + (f.ten || 'linh thú') + ' ăn ' + k.ten + ' ×' + k.n + (e ? ': ' + e : '')); if (!e) toast('🍖 ' + (f.ten || 'Linh thú') + ' ăn ' + k.ten + ' ×' + k.n); return; } } }
let NL_CAM = null;
const EV_API = {};
const tenQuoc = (ctx, slot) => safe(() => { const id = ctx.world.info(slot).quocGia; if (!id) return ''; const q = ctx.content.quocGia.get('quoc.' + id) || ctx.content.quocGia.get(id); const m = q && (q.vao_dat || []).join(' ').match(/đất ([^.,]+? Quốc)/); return m ? m[1] : id.charAt(0).toUpperCase() + id.slice(1) + ' Quốc'; }, '');
function suKienDangGap(a, ctx) { if (!ctx.run.active) return; const ev = safe(() => TT.game.encounterView(), null); if (!ev || ev.done || !Array.isArray(ev.choices) || !ev.choices.length) return;
const ct = ctx.content; const def = safe(() => ct.encounters.get(ev.id), null); const defs = def ? choiceDefs(def) : []; const sach = (x) => String(x || '').replace(/<[^>]*>/g, '').replace(/[-]/g, '').trim();
const c0 = el('div', S.card + ';border-left:4px solid ' + MUC.vang); c0.append(el('div', 'font-weight:700;color:var(--muc);' + F(13.5), '❗ Sự kiện đang gặp: ' + (def?.ten || ev.title || '')));
const vars0 = safe(() => TT.state().run.active?.vars, null) || {}; const cg0 = ctx.run.nhanVat.canhGioi || 0;
ev.choices.forEach((c, i) => { const d0 = defs.find((x) => x.re.test(sach(c.text))); const pl = CFG.heLo && (d0 || c.available === false) ? safe(() => phanLoaiLC(ct, d0 ? d0.o : null, vars0, cg0, c.available, c.risk && c.risk.level), null) : null; const p = CFG.heLo && c.chance && EV_API.tiLeThat ? EV_API.tiLeThat(c) : null;
const t = (i + 1) + '. ' + sach(c.text) + (c.available === false ? ' (chưa chọn được)' : '');
c0.append(el('div', 'margin-top:4px;' + F(13), (pl ? pl.ic + ' ' : '') + t)); if (pl) c0.append(nodeLC(pl, p, c.risk && c.risk.level)); else if (c.chance) c0.append(el('div', S.sub, 'game báo: ' + c.chance)); });
c0.append(el('div', S.sub + ';margin-top:4px', CFG.heLo ? 'Chọn ở màn sự kiện của game.' : 'Bật 🔮 trên thanh tiêu đề mod để xem lợi hại từng lựa chọn.')); a.append(c0); }
function viecDaNhan(a, ctx) { const L = (ctx.run.viecNhan || []).filter((v) => v && (v.hetHanNam === undefined || v.hetHanNam > ctx.run.nam)); if (!L.length) return; const ct = ctx.content; const nam = ctx.run.nam;
a.append(fold('qd_viec', '📜 Việc đã nhận (' + L.length + ')', 'Thưởng, hạn, đối thủ · chạm để xem', (b) => { for (const v of L) { const en = v.vars && v.vars.dich ? safe(() => ct.enemies.get(v.vars.dich), null) : null;
const th = [v.thuong ? '💰 ' + num(v.thuong) + ' linh thạch' : '', v.congHien ? '🏯 ' + num(v.congHien) + ' cống hiến' : '', Array.isArray(v.danhVong) && v.danhVong[1] ? '⭐ +' + v.danhVong[1] + ' danh vọng' : '', v.hetHanNam ? '⏳ còn ' + yrs(v.hetHanNam - nam) : ''].filter(Boolean).join(' · ');
const ty = v.slot ? travelY(ctx, v.slot) : null;
const c = card(String(v.ten || '').replace(/[\u0002\u0003]/g, ''), th + (en ? '\n⚔ Đối thủ: ' + en.ten + ' · ' + (realmName(en.canh_gioi || 0, en.tieu_canh_gioi || 0) || '') : '') + (ty !== null ? '\n📍 ' + placeName(ctx, v.slot) + ' · ' + diMat(ty) : ''), null, v.slot ? goBtn(ctx, v.slot) : null); if (v.slot && typeof v.hetHanNam === 'number') safe(() => { const d = dongTruyenTong(ctx, v.slot, v.hetHanNam); if (d) c.append(d); }); b.append(c); } })); }
const VIEWS = {
td(a, ctx, again) {
const g = G(); const need = ['huntTargets', 'huntRisk', 'targetedHunt', 'targetHuntBlock', 'encounterView', 'choose', 'closeEncounter', 'duKienTran', 'tocChienTran', 'xongTran', 'travelTo', 'travelBlockReason'].filter((k) => typeof g[k] !== 'function');
const goItem = (gk, ik) => { for (const l of LIVE) safe(() => l.open && l.open(gk, ik)); };
a.append(section('td_san', '🗡 Săn yêu', (b) => {
if (need.length) { b.append(lock('Tự săn tạm khóa', 'bản game này thiếu ' + need.join(', '))); return; }
const st = el('div', S.card + ';border-left:4px solid ' + (AUTO.on ? MUC.xanh : 'var(--vien-muc)'));
st.append(el('div', 'font-weight:700;' + F(14) + ';color:' + (AUTO.on ? MUC.xanh : 'var(--muc)'), AUTO.on ? '● Đang săn · lần ' + AUTO.n : '○ Đang nghỉ'),
el('div', S.sub, AUTO.on ? 'Mod tự đi, tự lần dấu, tự giao chiến. Bấm Dừng bất cứ lúc nào.' : (AUTO.why ? 'Lần cuối: ' + AUTO.why : 'Chỉ đánh quái game chấm dễ thắng' + (CFG.san.mau.ngang_suc ? ' + ngang sức' : '') + ' · tự chữa thương.')));
if (!AUTO.on && inTrip()) st.append(line('🌀 Đang ở trong bí cảnh: tự săn tạm nghỉ.' + (AUTO.choTrip ? ' Ra khỏi bí cảnh là mod tự săn tiếp.' : ''), null, MUC.lam));
const TAT = { dungThuong: false, dungTuiDay: false, dungKhiVan: false, dungDotPha: false, thoMin: 0, dungLT: 0, mauMin: 0, biVay: 'danh', khongToc: 'bo_qua' };
if (!AUTO.on && AUTO.whyKey && AUTO.whyKey !== 'trip') { const k = AUTO.whyKey;
st.append(row(btn('▶ Săn tiếp lần này', () => { AUTO.bypass = AUTO.bypass || {}; AUTO.bypass[k] = true; act('săn tiếp, bỏ qua ' + k); autoStart(true); again(); }, 'nut-chinh'),
k in TAT ? btn('⚙ Tắt hẳn điều kiện này', () => { CFG.san[k] = TAT[k]; saveCfg(); act('tắt hẳn ' + k); toast('Đã tắt hẳn. Bật lại ở Cài đặt săn.'); AUTO.whyKey = null; again(); }, 'nut-phu') : null)); }
const big = AUTO.on || AUTO.choTay ? btn(AUTO.choTay && !AUTO.on ? '⏸ Chờ bạn · Dừng' : '⏹ DỪNG SĂN', () => { autoStop('Đạo hữu bấm Dừng.', true); again(); }, 'nut-chinh') : btn('▶ CHẠY TỰ SĂN', async () => { const k = modTuDongKhac(); if (k.length && !CFG.dungMeo) { if (!(await hoiChac('Đang có mod ' + k.join(', ') + ' cũng tự động', 'Chạy cả hai sẽ giành nhau. Dùng tự săn của Mèo (nhớ tắt tự săn ở mod kia)?'))) return; CFG.dungMeo = true; saveCfg(); } autoStart(); again(); }, 'nut-chinh'); big.style.cssText += ';width:100%;min-height:48px;' + F(17); st.prepend(big);
{ const bc = baoCaoSan(ctx); if (bc) st.append(bc); const Lg = (AUTO.log || []).slice(0, 3);
for (const e of Lg) { const t = String(e.t || ''); st.append(el('div', S.sub + (/^(⏹|💀|⚠|✋)|Lỗi|lỗi/.test(t) ? ';color:#b8322a' : ''), t.slice(0, 80))); }
}
b.append(st);
{ const H1 = CFG.san.ht = CFG.san.ht || {}; const chip = el('div', 'display:flex;flex-wrap:wrap;gap:5px;align-items:center;margin-top:6px'); chip.append(el('span', 'font-weight:700;color:var(--muc-nhat);' + F(12.5), '🌿 Hành tẩu:'));
for (const [k, ten] of [['bat', 'Việc tại chỗ'], ['hai', 'Hái thuốc'], ['dao', 'Đào quặng'], ['thanThuc', 'Tìm linh dược'], ['amKhi', 'Lần âm khí']]) { const on = !!H1[k]; const c = btn((on ? '✓ ' : '') + ten, () => { H1[k] = !H1[k]; saveCfg(); act('hành tẩu ' + k); again(); }, 'nut-nho');
c.style.cssText += ';min-height:28px;padding:2px 9px;border-radius:14px;' + F(12) + (on ? ';border-color:var(--chu-do,#7a1f1a);color:var(--chu-do,#7a1f1a);font-weight:700' : ';opacity:.65'); if (k !== 'bat' && !H1.bat) c.style.opacity = '.4'; if ((k === 'thanThuc' || k === 'amKhi') && (Number(ctx.run.nhanVat.canhGioi) || 0) < 5) { c.style.opacity = '.35'; c.disabled = true; c.title = 'Từ Hóa Thần (game chỉ mở Thần thức quét vùng từ Hóa Thần)'; c.textContent = ten + ' · từ Hóa Thần'; } chip.append(c); }
chip.append(iTip('Săn hết lượt yêu thú ở vùng rồi mod mới làm thêm việc tại chỗ đã bật, mỗi việc mỗi nơi tối đa 1 lần / 3 năm game, chỉ chọn lựa chọn an toàn. "Việc tại chỗ" tắt thì các việc khác cũng nghỉ.')); b.append(chip); }
{ const one = (label, k, opts, tip) => hang(label, tip, chonNut(opts, (v) => String(CFG.san[k]) === String(v), (v) => { CFG.san[k] = v; saveCfg(); act('săn ' + k + '=' + v); }));
b.append(banDongSan());
b.append(fold('td_cdg', '⚙ Cài đặt săn', 'Phạm vi · đan · dừng khi', (cd) => { cd.append(
hang('Phạm vi săn (số vùng)', 'Số vùng hoang dã gần chỗ bấm Chạy nhất mà mod săn. Săn sạch vùng gần nhất (3 lượt) rồi mới mở rộng ra vùng kế tiếp, vùng cũ hồi lượt thì quay lại. Mặc định 8.', soO(() => CFG.san.soVung ?? 8, (v) => { CFG.san.soVung = v; }, 1, 30)),
batTat('Đánh cả Vàng (có thể bị thương)', () => !!CFG.san.mau.ngang_suc, (v) => { CFG.san.mau.ngang_suc = v; }, 'Mặc định Tắt: chỉ đánh con game chấm Xanh · dễ thắng. Bật: đánh cả Vàng · game ghi "thắng được, mang thương", đôi khi phải bỏ chạy mất linh thạch.'),
one('💊 Bị thương ăn đan', 'anDan', [['nho', 'Nhỏ → lớn'], ['lon', 'Lớn → nhỏ']], 'Bị thương thì tự ăn món chữa thương trong túi (giống game) rồi săn tiếp. Hết đan mà còn thương thì dừng.'),
batTat('Dừng khi túi đầy', () => !!CFG.san.dungTuiDay, (v) => { CFG.san.dungTuiDay = v; }, 'Mặc định Tắt: túi đầy game vẫn nhận đồ, để riêng chờ xếp lại; mod nhắc 1 lần rồi săn tiếp.'),
batTat('🧘 Hết đan thì bế quan dưỡng thương', () => CFG.san.bqThuong !== false, (v) => { CFG.san.bqThuong = v; }, 'Mặc định Bật: bị thương mà hết đan thì bế quan tại chỗ đúng số tháng cần cho lành (bảng Bế quan của game), xong săn tiếp. Thọ không đủ hoặc chỗ đó không cho bế quan thì dừng như cũ. Tắt: hết đan là dừng.'),
one('📿 Lịch luyện đầy', 'llDay', [['bq', 'Bế quan rồi săn tiếp'], ['dung', 'Dừng'], ['san', 'Săn tiếp lấy đồ']], 'Lịch luyện đầy thì săn thêm không tích thêm được năm bế quan, chỉ còn đồ rơi. Bế quan rồi săn tiếp (mặc định): bế quan tại chỗ để đổi lịch luyện ra tu vi, xong quay lại săn. Tu vi đã đầy hoặc đang kẹt bình cảnh thì không bế quan. Dừng: báo bạn tự lo. Săn tiếp: chỉ lấy đồ.'),
batTat('📦 Tự cất đồ chờ cất', () => CFG.san.catCho !== false, (v) => { CFG.san.catCho = v; }, 'Mặc định Bật: đồ rơi lúc túi đầy game để riêng chờ cất; túi có chỗ trống lại thì mod cất vào túi giúp (đúng nút Cất của game), không vứt gì.'),
hang('Dừng khi thọ dưới (năm)', 'Thọ còn ít thì dừng để lo đột phá hoặc tìm đan tăng thọ.', soO(() => CFG.san.thoMin, (v) => { CFG.san.thoMin = v; }, 0, 500)));
})); }
/* 4.6.3: gộp bộ đếm + 3 việc gần nhất vào khung trạng thái */
}, true));
a.append(section('td_cd', '🛠 Nâng cao', (b) => {
const one = (label, k, opts, tip, after) => hang(label, tip, chonNut(opts, (v) => String(CFG.san[k]) === String(v), (v) => { CFG.san[k] = v; saveCfg(); act('săn ' + k + '=' + v); if (after) safe(after); }));
const bt = (label, k, tip) => batTat(label, () => CFG.san[k], (v) => { CFG.san[k] = v; }, tip);
const so = (label, k, min, max, tip, step) => hang(label, tip, soO(() => CFG.san[k], (v) => { CFG.san[k] = v; }, min, max, step));
b.append(nhom('Khi gặp chuyện',
bt('🕊 Không đánh hạc & linh thú hiền', 'boHac', 'Bật (mặc định): mod không đánh hạc và linh thú hiền mà game trừ khí vận hoặc thêm tâm ma khi giết. Mod đọc đúng dữ liệu game, không đoán theo tên.'),
one('Gặp biến cố giữa đường', 'gapBienCo', [['an_toan', 'Chọn đường ít hại'], ['dung', 'Dừng, hỏi tôi']], 'Chọn đường ít hại (mặc định): có lựa chọn rút lui không giao chiến, không mất đồ thì chọn; nếu mọi lựa chọn đều là giao chiến thì chọn trận nhẹ nhất trong màu cho phép; còn lại (kết quả chưa rõ) thì dừng hỏi bạn. Dừng, hỏi tôi: gặp gì cũng dừng để bạn tự chọn.'),
one('Trận dự đoán thua', 'chay', [['tu', 'Tự bỏ chạy ít hại'], ['dung', 'Dừng, hỏi tôi']], 'Tự bỏ chạy (mặc định), theo đúng luật bỏ chạy của game, chỉ ném khi chắc thoát 100%: 1) ném linh thạch đúng giá game đòi; 2) không đủ hoặc là yêu thú (không màng linh thạch) thì ném đồ rẻ nhất trước, không ném đồ đã khóa và đồ từ Thiên phẩm trở lên; 3) quỷ, thi, yêu vương không nhận gì: hiện hộp hỏi bạn có đốt thọ (huyết độn) không, mod không bao giờ tự đốt thọ.'),
one('Trận không cho tốc chiến', 'khongToc', [['bo_qua', 'Bỏ qua con đó'], ['dung', 'Dừng, hỏi tôi']], 'Game chỉ cho tốc chiến khi địch là quái thường, không bị ép đánh và bạn không bị thương. Bỏ qua con đó (mặc định): mod bỏ chạy theo đúng luật ở trên (chỉ ném linh thạch hoặc đồ rẻ khi chắc thoát; cần đốt thọ thì dừng hỏi) rồi không săn con đó nữa trong lượt này. Dừng, hỏi tôi: mod dừng để bạn tự đánh tay.'),
one('Bị vây khốn', 'biVay', [['dung', 'Dừng, báo tôi'], ['danh', 'Đánh nếu dự đoán thắng']], 'Bị vây khốn thì game không cho bỏ chạy. Dừng, báo tôi (mặc định): mod dừng ngay để bạn tự xem. Đánh nếu dự đoán thắng: mod chỉ tốc chiến khi game dự đoán thắng; dự đoán thua thì vẫn dừng báo bạn.'),
one('Thắng tu sĩ: xử trí kẻ bại trận', 'xuTri', [['hoi', 'Hỏi tôi'], ['tha', 'Tha mạng'], ['ket_lieu', 'Kết liễu'], ['phe', 'Phế tu vi'], ['suu_hon', 'Sưu hồn']], 'Thắng người (tu sĩ) thì game hỏi xử trí ra sao. Hỏi tôi (mặc định): mod dừng để bạn tự chọn. Chọn sẵn một cách thì mod làm hộ, nhưng nếu game báo cách đó kéo theo hậu quả (thế lực của hắn kết thù…) hoặc lúc đó game chưa cho dùng thì mod vẫn dừng hỏi bạn. Theo game: Kết liễu nghiêng về sát; Tha mạng nghiêng về từ bi; Phế tu vi phá đan điền, để hắn sống kiếp phàm nhân; Sưu hồn chỉ có khi cảnh giới bạn đủ cao và cao hơn hắn. Săn yêu thú thì không có bước này.'),
one('Địch mang thương bỏ chạy', 'dichChay', [['tha', 'Buông tha'], ['duoi', 'Đuổi theo']], 'Địch mang thương tháo chạy thì game hỏi đuổi hay buông. Buông tha (mặc định): an toàn, săn tiếp. Đuổi theo: tốn thêm thời gian, có thể đuổi kịp và đánh tiếp (vẫn theo luật dự đoán thắng / bỏ chạy ở trên) hoặc mất dấu.')));
b.append(nhom('Máu', so('Máu dự đoán trong trận dưới (%)', 'mauMin', 0, 90, 'Game dự đoán thắng nhưng máu thấp nhất trong trận tụt dưới mức này thì mod rút lui. Mặc định 50%. Để 0 là tắt.')));
const bq = Object.entries(CFG.san.boQua || {});
b.append(nhom('Không đánh (' + bq.length + ')', bq.length ? chonNut(bq.map(([id, ten]) => [id, '✕ ' + ten]), () => false, (id) => { delete CFG.san.boQua[id]; saveCfg(); act('đánh lại ' + id); again(); }) : null,
el('div', S.sub, bq.length ? 'Chạm vào tên để cho mod đánh lại con đó.' : 'Chưa có con nào. Ở mục Tự săn, bấm "Không đánh" cạnh con yêu thú (vd hạc) để mod luôn bỏ qua nó.')));
}, false, 'Tu sĩ, bị vây, máu rút lui, con không đánh'));
a.append(section('td_rr', '🎲 Luân Hồi: chọn lại tư chất', (b) => {
const r = ctx.run; const young = rrYoung(r);
if (RR.vua && !RR.busy && !RR.found) { const v0 = card('✓ Đã vào kiếp mới', RR.vua.d + ' · sau ' + RR.vua.n + ' lần thử', 'xanh'); v0.style.background = 'rgba(61,138,74,.12)'; v0.append(row(btn('Ẩn', () => { RR.vua = null; again(); }, 'nut-nho'))); b.append(v0); }
if (!RR.found && !RR.busy) b.append(giaiThich('① Vào kiếp mới, chưa đi hay làm gì · ② chọn linh căn, hệ, thể chất bên dưới · ③ bấm CHẠY ROLL. Thử bao nhiêu lần cũng không tốn gì, vào kiếp thì kiếp chỉ +1.'));
if (RR.found && !RR.busy && !(CFG.reroll.tuVao !== false && young && r)) { const tcd0 = safe(() => ctx.content.theChat.get(RR.found.nv.theChat), null);
const ok = card('✓ Đã roll được tư chất đúng yêu cầu', (RR.found.def?.ten || '') + ' · hệ ' + (RR.found.nv.linhCan?.he || []).map((h) => HE_TEN[h] || h).join('–') + ' · ' + (tcd0?.ten || RR.found.nv.theChat) + ' (sau ' + RR.tried + ' lần)', 'xanh');
ok.style.background = 'rgba(61,138,74,.12)'; ok.style.border = '1.5px solid ' + MUC.xanh; ok.style.borderLeftWidth = '5px'; ok.style.cursor = 'pointer'; ok.onclick = (e) => { if (e.target.closest && e.target.closest('button')) return; rerollApply(false); };
ok.append(row(btn('▶ Vào kiếp này', () => rerollApply(), 'nut-chinh'), btn('🎲 Roll tiếp', () => { RR.found = null; rerollFind(ctx, () => again()); }, 'nut-phu'))); b.append(ok); }
if (young) { const big = btn(RR.busy ? '⏳ ĐANG ROLL… ' + RR.tried : '🎲 CHẠY ROLL', () => { if (RR.busy) { RR.stop = true; return; } rerollFind(ctx, () => again()); }, 'nut-chinh'); big.style.cssText += ';width:100%;min-height:48px;' + F(17); b.append(big);
b.append(batTat('Đạt yêu cầu thì tự vào kiếp', () => CFG.reroll.tuVao !== false, (v) => { CFG.reroll.tuVao = v; }, 'Bật (mặc định): roll ra đúng tư chất là mod vào kiếp mới luôn, không hỏi lại (giống Trợ Lý). Tắt: hiện khung xanh, bạn tự bấm Vào kiếp hoặc Roll tiếp. Màn đầu game thì luôn chờ bạn vào game trước.', again)); }
if (!young) b.append(lock(r && r.tran ? 'Đang trong trận: không roll được' : 'Kiếp này không roll được nữa', r && r.tran ? 'đánh xong trận rồi xem lại' : 'nhân vật đã làm việc (đi đường, bế quan, sự kiện…) nên thời gian đã trôi. Sang kiếp mới, vào kiếp xong chưa làm gì thì roll ngay'));
if (!r) b.append(nhom('Kiếp mới (chưa vào kiếp)', el('div', S.sub, 'Bạn đang ở màn đầu. Chọn độ khó, giới tính rồi roll; đạt thì bấm "Vào kiếp này" là vào ngay, mod mở kiếp bằng đúng hàm Kiếp mới của game.'),
hang('Độ khó', 'Tên độ khó lấy từ game: Thuận Thiên (dễ), Trung Đạo (thường), Nghịch Thiên (khó).', chonNut([['easy', 'Thuận Thiên'], ['normal', 'Trung Đạo'], ['hardcore', 'Nghịch Thiên']], (v) => (CFG.reroll.doKho || 'normal') === v, (v) => { CFG.reroll.doKho = v; RR.mau = null; saveCfg(); })),
hang('Giới tính', null, chonNut([['nam', 'Nam'], ['nu', 'Nữ']], (v) => (CFG.reroll.gioiTinh || 'nam') === v, (v) => { CFG.reroll.gioiTinh = v; saveCfg(); }))));
if (!r) safe(() => { const m = TT.state().meta || {}; const mk = ctx.content.moKhoa; const ten = (id) => safe(() => mk.get(id).ten, null) || id;
const tm = m.thienMenh || {}; const tmK = { nuoc: 'nước', xuatThan: 'xuất thân', he: 'hệ', spiritRoot: 'linh căn', constitution: 'thể chất' }; const tmL = Object.keys(tm).filter((k) => tm[k] !== undefined).map((k) => tmK[k] || k);
const lp = (m.repeatFare || []).map(ten); const lpNay = (m.nextLifeGoods || []).map(ten);
b.append(nhom('Bến Vong Xuyên (đặt trong game)', el('div', S.txt, '🪙 Điểm luân hồi: ' + num(m.diemLuanHoi || 0) + ' · đã mở ' + Object.keys(m.moKhoa || {}).length + ' mục Mở Khóa'),
el('div', S.txt, '🌟 Thiên Mệnh: ' + (tmL.length ? 'đã chọn ' + tmL.join(', ') : 'chưa chọn')), el('div', S.txt, '🎒 Lộ phí kiếp tới: ' + (lpNay.length ? lpNay.join(', ') : 'chưa mua') + (lp.length ? ' · tự mua lại mỗi kiếp: ' + lp.join(', ') : '')),
el('div', S.sub, 'Roll đã tính theo đúng các mục trên. Muốn đổi thì mua / chọn ở màn Bến Vong Xuyên của game trước rồi roll. Mod chỉ đọc, không tự tiêu điểm luân hồi.')));
b.append(batTat('Chọn xuất thân kiếp sau', () => !!CFG.reroll.xtChon, (v) => { CFG.reroll.xtChon = v; }, 'Mặc định tắt. Mặc định game: xuất thân ngẫu nhiên theo nơi sinh. Chọn được cần mở quyền "Thiên mệnh: Chọn xuất thân" ở Bến Vong Xuyên (tốn điểm luân hồi), và từng xuất thân phải mở riêng (cũng tốn điểm).', () => again()));
if (CFG.reroll.xtChon) { const KQ = 'mo_khoa.chon_xuat_than'; const q = safe(() => mk.get(KQ), null); const coQ = !!(m.moKhoa || {})[KQ]; const giaQ = q && q.nac && q.nac[0] ? q.nac[0].gia : null;
const w = el('div', 'display:grid;gap:4px;margin:2px 0 6px 6px;padding-left:8px;border-left:2px solid var(--vien-muc)');
w.append(el('div', S.sub, coQ ? '✓ Đã mở quyền chọn xuất thân. Chạm một xuất thân để đặt cho kiếp sau (miễn phí), chạm lại để bỏ (về ngẫu nhiên).' : '🔒 Chưa mở quyền chọn xuất thân: cần ' + (giaQ ?? '?') + ' điểm luân hồi' + (q && q.can_kiep ? ', trải đủ ' + q.can_kiep + ' kiếp' : '') + ' (bạn có ' + num(m.diemLuanHoi || 0) + '). Mua ở Bến Vong Xuyên của game.'));
const XT = fn('progress/luan_hoi', 'xuatThanDaMo'); const ds = [...(ctx.content.origins?.values?.() || [])].filter((o) => o && o.id); const cur = (m.thienMenh || {}).xuatThan;
const chips = el('div', 'display:flex;gap:5px;flex-wrap:wrap');
for (const o of ds) { const k = String(o.id).replace(/^origin\./, ''); const mo = XT ? safe(() => XT(m, ctx.content, k), false) : false; const muaK = 'mo_khoa.xuat_than.' + k; const gia = safe(() => mk.get(muaK).nac[0].gia, null);
const c = btn((cur === k ? '✓ ' : mo ? '' : '🔒 ') + (o.ten || k) + (!mo && gia ? ' · ' + gia + ' điểm' : ''), () => { if (!coQ) { toast('Cần mở quyền "Thiên mệnh: Chọn xuất thân" ở Bến Vong Xuyên trước.'); return; } if (!mo) { toast('Xuất thân này chưa mở: mua ở Bến Vong Xuyên (' + (gia ?? '?') + ' điểm luân hồi).'); return; }
const ok = safe(() => { const r0 = TT.game.datThienMenh({ xuatThan: cur === k ? undefined : k }); return r0 === undefined || r0 === true || (r0 && !r0.loi); }, false); toast(ok ? (cur === k ? 'Đã bỏ chọn, kiếp sau xuất thân ngẫu nhiên.' : 'Kiếp sau xuất thân: ' + (o.ten || k) + '.') : 'Game chưa cho đặt lúc này: mở màn Bến Vong Xuyên của game rồi chọn ở mục Thiên Mệnh.'); act('đặt xuất thân ' + k); again(); }, cur === k ? 'nut-chinh' : 'nut-phu');
c.style.cssText += ';border-radius:14px;padding:3px 10px;' + F(12.5); if (o.mo_ta) c.title = sachT(String(o.mo_ta)); chips.append(c); }
w.append(chips); b.append(w); }
});
const R0 = CFG.reroll; const LC = lcList(ctx); const TC = [...ctx.content.theChat.values()].filter((x) => Number(x.ti_le) > 0).sort((p, q) => (q.ti_le - p.ti_le) || p.ten.localeCompare(q.ten, 'vi')); const tcSum = TC.reduce((t, x) => t + Number(x.ti_le), 0) || 1;
const fp = (p) => (p * 100 < 10 ? (p * 100).toFixed(1).replace('.', ',') : Math.round(p * 100)) + '%';
const ML = RR.mau && RR.mau.list.length ? RR.mau.list : null;
const pc = (f) => { if (!ML) return ''; const n = ML.filter(f).length; const p = n / ML.length * 100; return ' · ' + (n === 0 ? '<0,3%' : (p < 1 ? p.toFixed(1) : Math.round(p)) + '%'); };
const togg = (arr, v) => { const i = arr.indexOf(v); if (i >= 0) arr.splice(i, 1); else arr.push(v); saveCfg(); safe(rate); };
const rateBox = el('div', S.txt + ';font-weight:700');
const rate = () => { if (!ML) { rateBox.textContent = ''; return; } const n = ML.filter((x) => rrMatch(x)).length; const p = n / ML.length;
rateBox.textContent = '≈ ' + (n ? (p * 100 < 1 ? (p * 100).toFixed(1) : Math.round(p * 100)) + '% kiếp đạt yêu cầu → trung bình ~' + num(Math.ceil(1 / p)) + ' lần thử' : 'Chưa thấy kiếp nào đạt trong ' + ML.length + ' lần thử mẫu: yêu cầu rất hiếm, nên nới bớt.'); };
const xoa = (k) => btn('Bỏ chọn', () => { R0[k] = []; saveCfg(); again(); }, 'nut-phu');
b.append(nhom('Linh căn (chọn một hay nhiều)', chonNut(LC.map((x) => [x.id.slice(9), x.ten + ' ×' + x.toc_do + pc((m) => m.linhCan?.pham === x.id.slice(9))]), (v) => R0.pham.includes(v), (v) => togg(R0.pham, v)),
el('div', S.sub, (R0.pham.length ? 'Đạt khi ra một trong các phẩm đã chọn.' : 'Chưa chọn: phẩm nào cũng được.') + ' ×số là tốc độ tu luyện theo game.'), R0.pham.length ? row(xoa('pham')) : null));
b.append(nhom('Hệ linh căn', chonNut(Object.entries(HE_TEN).map(([k, t]) => [k, t + pc((m) => (m.linhCan?.he || []).includes(k))]), (v) => R0.he.includes(v), (v) => togg(R0.he, v)),
hang('Cách xét hệ', 'Có ít nhất 1: linh căn chứa ít nhất một hệ đã chọn. Có đủ: chứa tất cả các hệ đã chọn (có thể thêm hệ khác). Chỉ gồm: mọi hệ của linh căn đều nằm trong các hệ đã chọn.',
chonNut([['co', 'Có ít nhất 1'], ['du', 'Có đủ'], ['chi', 'Chỉ gồm']], (v) => R0.heMode === v, (v) => { R0.heMode = v; saveCfg(); safe(rate); })), R0.he.length ? row(xoa('he')) : el('div', S.sub, 'Chưa chọn: hệ nào cũng được.')));
b.append(nhom('Thể chất (chọn một hay nhiều)', chonNut(TC.map((x) => [x.id, x.ten + ' ' + fp(x.ti_le / tcSum) + (ML ? ' (thử' + pc((m) => m.theChat === x.id).replace(' ·', '') + ')' : '')]), (v) => R0.tc.includes(v), (v) => togg(R0.tc, v)),
hang('Tỉ lệ gốc', 'Số % cạnh tên là tỉ lệ gốc tính từ trọng số ti_le trong dữ liệu thể chất của game (' + TC.map((x) => x.ten + ' ' + x.ti_le).join(', ') + '; tổng ' + tcSum + '). Khi tạo kiếp, xuất thân làm lệch tỉ lệ một số thể chất (ti_le_xuat_than), nên bấm Ước tính tỉ lệ để xem số (thử) gần thực tế hơn.', null),
R0.tc.length ? row(xoa('tc')) : el('div', S.sub, 'Chưa chọn: thể chất nào cũng được. Chạm tên để chọn, chạm lần nữa để bỏ.')));
const est = btn(RR.mauBusy ? '⏳ Đang ước tính… ' + (RR.mau?.done || 0) + '/300' : (ML ? '📊 Ước tính lại tỉ lệ' : '📊 Ước tính tỉ lệ (thử mẫu 300 kiếp)'), () => { if (!RR.mauBusy) rerollSample(ctx, () => { if (!RR.mauBusy) again(); else est.textContent = '⏳ Đang ước tính… ' + (RR.mau?.done || 0) + '/300'; }); }, 'nut-phu');
b.append(nhom('Tỉ lệ', row(est), rateBox, el('div', S.sub, 'Tỉ lệ tính bằng cách tạo thử kiếp thật bằng hàm của game (trên bản sao) theo độ khó, giới tính hiện tại; số % là ước lượng từ mẫu, không phải số cố định.')));
rate();
b.append(nhom('Thử', hang('Thử tối đa (lần)', 'Thử đủ số lần này mà chưa đạt thì dừng để bạn nới yêu cầu.', soO(() => R0.toiDa, (v) => { R0.toiDa = v; }, 1, 5000))));
const res = el('div', 'display:grid;gap:4px'); const draw = () => { res.replaceChildren();
res.append(el('div', S.sub, 'Lượt này: ' + RR.tried + ' lần · Tổng đã thử: ' + num(R0.tong) + ' lần'));
if (RR.busy) res.append(el('div', S.txt, '⏳ Đang thử… ' + RR.tried + ' lần'), row(btn('Dừng thử', () => { RR.stop = true; }, 'nut-phu')));
else if (RR.found) { const tcd = safe(() => ctx.content.theChat.get(RR.found.nv.theChat), null);
res.append(card('✓ Tìm được sau ' + RR.tried + ' lần', 'Linh căn: ' + (RR.found.def?.ten || '') + ' (tu luyện ×' + (RR.found.def?.toc_do ?? '?') + ') · hệ ' + (RR.found.nv.linhCan?.he || []).map((h) => HE_TEN[h] || h).join('–') + '\nThể chất: ' + (tcd?.ten || RR.found.nv.theChat) + (tcd?.mo_ta ? ' · ' + tcd.mo_ta : '') + '\nXuất thân: ' + (safe(() => ctx.content.origins.get('origin.' + RR.found.nv.xuatThan)?.ten, null) || RR.found.nv.xuatThan || '?'), 'xanh', btn(runNow() ? 'Bắt đầu kiếp này' : 'Vào kiếp này', () => rerollApply(), 'nut-chinh'), null, 'Bấm Bắt đầu: game hỏi xác nhận, đồng ý thì kiếp hiện tại được thay bằng kiếp mới với tư chất này.')); }
else if (RR.vua && RR.vua.n === RR.tried) res.append(card('✓ Đạt sau ' + RR.tried + ' lần, đã vào kiếp mới', RR.vua.d, 'xanh'));
else if (RR.ly) res.append(card('Không roll được', RR.ly, 'vang'));
else if (RR.tried) { const cd = card('Chưa đạt sau ' + RR.tried + ' lần', 'Yêu cầu khó quá. Bấm Nới yêu cầu: mod tự thêm linh căn kế dưới (hoặc nới hệ, bỏ thể chất) rồi chạy tiếp. Hoặc tăng Thử tối đa.' + (RR.noi ? '\nVừa nới: ' + RR.noi + '.' : ''), 'vang');
if (young) cd.append(row(btn('↘ Nới yêu cầu và roll tiếp', () => { const t = rrNoi(ctx); RR.noi = t; if (!t) { toast('Đã nới hết mức, hãy tăng Thử tối đa.'); return; } act('nới roll: ' + t); rerollFind(ctx, () => again()); }, 'nut-chinh'))); res.append(cd); }
if (RR.log.length) { res.append(nhomT('Nhật ký thử (' + RR.log.length + ' lần gần nhất)'), row(btn('Xoá nhật ký', () => { RR.log = []; safe(draw); }, 'nut-phu')));
for (const x of RR.log.slice(0, 25)) res.append(el('div', S.txt + ';border-bottom:1px dotted var(--vien-hud);padding:2px 0' + (x.ok ? ';color:' + MUC.xanh + ';font-weight:700' : ''), '#' + x.n + ' · ' + x.t + (x.ok ? ' ✓' : ''))); }
};
b.append(res); draw();
}, false, 'Linh căn, hệ, thể chất mong muốn'));
},
hop(a, ctx, again) {
const L = notiList(); const nam = ctx.run.nam;
if (CFG.haCap) { const ten = (NLOAI.find((y) => y[0] === CFG.haCap) || [0, CFG.haCap])[1]; const c = el('div', S.card + ';border-left:4px solid ' + NMAU.vang);
c.append(el('div', S.txt, 'Đạo hữu bỏ qua "' + ten + '" 3 lần liền, Mèo đã hạ xuống Vàng (không lên dấu ! nữa).'));
const r = row(btn('Hoàn tác', () => { CFG.baoLoai = Object.assign({}, CFG.baoLoai, { [CFG.haCap]: 'do' }); CFG.haCap = null; saveCfg(); again(); }, 'nut-nho'), btn('Được', () => { CFG.haCap = null; saveCfg(); again(); }, 'nut-nho')); r.style.justifyContent = 'flex-end'; c.append(r); a.append(c); }
const all0 = L.filter((x) => notiShow0(x)); const act0 = all0.filter((x) => notiShow(x)); const gan = (ds) => { const ty = (x) => (x.slot ? safe(() => travelY(ctx, x.slot), null) : null); const m = ds.map((x, i) => ({ x, i, y: ty(x) })); m.sort((p, q) => ((p.y ?? -1) - (q.y ?? -1)) || (p.i - q.i)); return m.map((o) => o.x); };
const tc = gan(act0.filter((x) => x.loai === 'thecuc')); const red = gan(act0.filter((x) => x.lv === 'do' && x.loai !== 'thecuc')); const yel = gan(act0.filter((x) => x.lv === 'vang' && x.loai !== 'thecuc')); const lo = L.filter((x) => x.lo && !x.bo && notiShow({ ...x, lo: false, bo: false })).slice(0, 10);
const openAt = (o) => () => { act('mở ' + o.join('/')); for (const l of [...LIVE]) safe(() => l.open && l.open(o[0], o[1])); };
{ const an = CFG.hopAn || {}; const dem = (k) => all0.filter((x) => chipOf(x.loai) === k).length; const hang = el('div', 'display:flex;flex-wrap:wrap;gap:5px');
for (const [k, ten] of HOP_CHIP) { const n = dem(k); if (!n && !an[k]) continue; const bat = !an[k];
const b = btn((bat ? '✓ ' : '') + ten + (n ? ' ' + n : ''), () => { CFG.hopAn = Object.assign({}, CFG.hopAn, { [k]: bat }); if (!bat) delete CFG.hopAn[k]; saveCfg(); notiPaint(); again(); }, 'nut-nho');
b.style.cssText += ';min-height:28px;padding:2px 9px;border-radius:14px;' + F(12) + (bat ? ';border-color:var(--chu-do,#7a1f1a);color:var(--chu-do,#7a1f1a);font-weight:700' : ';opacity:.6;text-decoration:line-through'); hang.append(b); }
if (hang.children.length) a.append(hang); }
const tin = (x, mau) => { const c = el('div', S.card + ';border-left:4px solid ' + mau + (x.lo ? ';opacity:.55' : '') + (x.gon ? ';padding-top:6px;padding-bottom:6px' : '')); const t = el('div', 'font-weight:700;color:var(--muc);display:flex;gap:6px;align-items:center;' + F(13));
{ const idM = x.mon || (CFG.watch || []).find((id) => { const tn = itemName(ctx, id); return tn && String(x.t || '').startsWith(tn); }); const icM = idM && safe(() => icon(idM, x.gon ? 22 : 28), null); if (icM) { icM.style.flex = '0 0 auto'; t.append(icM); } }
if (!x.seen && !x.lo) t.append(el('span', 'flex:0 0 auto;background:#c0221a;color:#fff;border-radius:3px;padding:0 4px;' + F(10.5), 'MỚI')); t.append(el('span', 'flex:1;min-width:0', x.t + (x.gon && x.het ? ' · ' + conNua(x.het, nam, 'hết') : '')));
const gb = btn(x.gon ? '+' : '−', () => { x.gon = !x.gon; notiSave(); again(); }, 'nut-nho'); gb.style.cssText += ';flex:0 0 auto;min-height:26px;min-width:30px;padding:0 6px;font-weight:700'; gb.title = x.gon ? 'Mở ra' : 'Thu gọn'; t.append(gb); c.append(t);
if (x.gon) return c;
if (x.s) c.append(el('div', S.txt + ';white-space:pre-line', x.s)); if (x.slot && !x.lo && typeof x.het === 'number') safe(() => { const d = dongTruyenTong(ctx, x.slot, x.het); if (d) c.append(d); }); if (x.lo) c.append(el('div', S.sub, 'Đã qua' + (x.het ? ' (năm ' + Math.floor(x.het) + ')' : '') + ' mà chưa kịp xem.'));
const bs = [];
if (!x.lo) bs.push(btn('Bỏ qua', () => { x.bo = true; x.seen = true; boQuaDem(x.loai); notiSave(); notiPaint(); again(); }, 'nut-nho'));
if (Array.isArray(x.noi) && x.noi.length > 1 && !x.lo) { for (const p0 of x.noi.slice(0, 3)) { const g = goBtn(ctx, p0.slot); if (g) { g.textContent = '📍 ' + placeName(ctx, p0.slot); bs.push(g); } } }
else if (x.slot && !x.lo) { const g = goBtn(ctx, x.slot); if (g) bs.push(g); }
if (!x.lo) safe(() => { const tq = timTuTin(ctx, x); if (tq) { const b = btn('🔍 Tìm', () => timToi(tq[0], tq[1]), 'nut-nho'); b.title = 'Tra "' + tq[0] + '" trong ô Tìm'; bs.push(b); } });
if (x.open && !x.slot && !x.lo) bs.push(btn('Mở ' + ((GROUPS.find((g) => g.k === x.open[0])?.items || []).find((i) => i.k === x.open[1])?.ten || 'mục'), openAt(x.open), 'nut-nho'));
if (bs.length) { const r = row(...bs); r.style.justifyContent = 'flex-end'; r.style.flexWrap = 'wrap'; c.append(r); } return c; };
const head = (t, n, ...extra) => { const h = el('div', 'display:flex;align-items:center;gap:6px;margin-top:2px'); h.append(el('span', 'flex:1;font-weight:700;color:var(--muc-nhat);' + F(12.5), t + ' · ' + n)); for (const e of extra) if (e) h.append(e); return h; };
const gonHet = (ds) => { const tatGon = ds.every((x) => x.gon); return btn(tatGon ? 'Mở hết' : 'Thu gọn hết', () => { for (const x of ds) x.gon = !tatGon; notiSave(); again(); }, 'nut-nho'); };
if (!red.length && !yel.length && !lo.length && !tc.length) { a.append(card('Chưa có tin nào', 'Có tin quan trọng thì nút mèo hiện dấu ! đỏ.' + (Object.keys(CFG.hopAn || {}).length ? ' Một số loại tin đang bị bỏ tick ở trên.' : ''), 'xanh')); }
if (red.length) { a.append(head('🔴 Quan trọng', red.length, red.length > 1 ? gonHet(red) : null, btn('Đã xem hết', () => { for (const x of L) x.seen = true; notiSave(); notiPaint(); again(); }, 'nut-nho'))); for (const x of red) a.append(tin(x, NMAU.do)); }
if (yel.length) { if (CFG.bao === 'tat_ca') { a.append(head('🟡 Nên biết', yel.length, yel.length > 1 ? gonHet(yel) : null)); for (const x of yel) a.append(tin(x, NMAU.vang)); }
else a.append(fold('hop_vang', '🟡 Nên biết (' + yel.length + ')', 'Tin nhỏ, không gấp · chạm để xem', (b) => { for (const x of yel) b.append(tin(x, NMAU.vang)); })); }
if (tc.length) a.append(fold('hop_tc', '🌐 Thế cục (' + tc.length + ')', 'Đại bỉ, đấu giá, tông môn tuyển đồ… gần lên trước', (b) => { const mo = !!CFG.tcMo; for (const x of mo ? tc : tc.slice(0, 8)) b.append(tin(x, x.lv === 'do' ? NMAU.do : NMAU.vang)); if (tc.length > 8) b.append(row(btn(mo ? 'Thu gọn ▴' : 'Xem thêm ' + (tc.length - 8) + ' (xa hơn) ▾', () => { CFG.tcMo = !mo; saveCfg(); again(); }, 'nut-nho'))); }));
if (HOP_KK) a.append(el('div', S.sub, '⛔ ' + HOP_KK + ' hẹn không kịp tới (kể cả truyền tống) đã ẩn.'));
if (lo.length) { a.append(head('⚪ Đã qua', lo.length, btn('Dọn', () => { NOTI = L.filter((x) => !x.lo); notiSave(); notiPaint(); again(); }, 'nut-nho'))); for (const x of lo) a.append(tin(x, NMAU.lo)); }
const bo = L.filter((x) => x.bo).length; if (bo) a.append(row(btn('Hiện lại ' + bo + ' tin đã bỏ qua', () => { for (const x of L) x.bo = false; notiSave(); notiPaint(); again(); }, 'nut-nho')));
setTimeout(() => { let ch = false; for (const x of L) if (!x.seen && notiShow(x)) { x.seen = true; ch = true; } if (ch) { notiSave(); notiPaint(); } }, 50);
},
nk(a, ctx, again) {
a.append(section('td_nk', '📜 Nhật ký săn', (b) => {
const sb = statBox(ctx, true); if (sb) b.append(sb);
if (AUTO.st || AUTO.log.length) b.append(row(btn('🗑 Xoá nhật ký và bộ đếm', () => { AUTO.log = []; AUTO.st = AUTO.on ? newStat() : null; if (AUTO.st) AUTO.st.lan = 1; act('xoá nhật ký săn'); again(); }, 'nut-phu')));
if (!AUTO.log.length) { b.append(el('div', S.sub, 'Chưa săn con nào. Bấm Chạy tự săn để bắt đầu.')); return; }
for (const x of AUTO.log) b.append(el('div', S.txt + ';border-bottom:1px dotted var(--vien-hud);padding:3px 0', 'năm ' + Math.floor(x.nam) + ' · ' + x.t));
}, false, AUTO.log.length ? AUTO.log.length + ' dòng · bộ đếm' : 'Chưa săn con nào'));
},
gd(a) {
const opt = (label, key, opts, tip, after) => hang(label, tip, chonNut(opts, (v) => String(CFG[key]) === String(v), (v) => { CFG[key] = v; if (key === 'size' || key === 'boCuc') CFG.tuThietBi = false; saveCfg(); act('giao diện ' + key + '=' + v); if (after) safe(after); else rebuildAll(); }));
a.append(el('div', S.sub, 'Chỉnh cho vừa mắt và vừa tay. Thay đổi hiện ngay, lưu riêng trên máy này.'),
nhom('Biểu tượng',
opt('Biểu tượng nhóm', 'bieuTuong', [['theo', 'Theo game'], ['tm', 'Thủy mặc'], ['han', 'Chữ Hán']], 'Theo game (mặc định): đọc mục Biểu tượng trong Cấu hình của game. Game để "Ấn" thì mod dùng thủy mặc, để "Chữ Hán" thì mod dùng chữ Hán trong con dấu: 修 Tu luyện · 動 Tự động · 尋 Tìm đồ · 塵 Hồng Trần · 雜 Thêm.')),
nhom('Chữ và khung',
opt('Cỡ chữ', 'coChu', [[0.9, 'Nhỏ hơn'], [1, 'Theo game'], [1.15, 'Lớn hơn']], 'Theo game (mặc định): đúng Cỡ chữ bạn chọn trong Cấu hình của game. Nhỏ hơn / Lớn hơn: chỉnh thêm riêng cho khung mod. Ô gõ chữ luôn giữ cỡ 16 để iPhone không tự phóng to.'),
opt('Mật độ', 'matDo', [['gon', 'Gọn'], ['thoang', 'Thoáng']], 'Gọn: nhiều thông tin trên một màn. Thoáng: khoảng cách rộng hơn, nút to hơn, dễ bấm.'),
opt('Nền khung', 'nen', [['dac', 'Giấy đặc'], ['trong', 'Hơi trong']], 'Hơi trong: thấy mờ mờ bản đồ phía sau khung mod.'),
hang('Tự chọn theo thiết bị', 'Bật (mặc định): mod tự nhận điện thoại / máy tính bảng / máy tính rồi chọn cỡ khung và vị trí 5 nhóm cho hợp (điện thoại: khung nhỏ, nhóm ở dưới; máy tính bảng: khung vừa; máy tính: khung lớn, nhóm bên trái). Chọn tay Cỡ khung hay Vị trí bên dưới thì tự tắt.',
chonNut([[true, 'Bật'], [false, 'Tắt']], (v) => (CFG.tuThietBi !== false) === v, (v) => { CFG.tuThietBi = v; autoLook(); saveCfg(); rebuildAll(); })),
opt('Cỡ khung', 'size', [['s', 'Nhỏ'], ['m', 'Vừa'], ['l', 'Lớn']], 'Độ rộng khung: Nhỏ 360, Vừa 430, Lớn 600 điểm ảnh. Màn nhỏ hơn thì khung tự co cho vừa.'),
opt('Ấn giữ để kéo xếp nhóm, mục', 'giuKeo', [[1, '1 giây'], [3, '3 giây'], [0, 'Tắt']], 'Ấn giữ (ngón tay hoặc chuột) vào tên nhóm ở dưới hay tên mục ở trên đủ thời gian này, khi viền đỏ nét đứt hiện ra thì kéo sang chỗ mới rồi thả tay. Mod nhớ thứ tự trên máy này.'),
opt('Vị trí 5 nhóm', 'boCuc', [['duoi', 'Ở dưới'], ['trai', 'Bên trái']], 'Ở dưới: hợp cầm điện thoại một tay, ngón cái với tới dễ. Bên trái: hợp màn rộng (máy tính, iPad), nhóm xếp thành cột, nội dung bên phải.')),
row(btn('Về thứ tự mặc định', () => { CFG.thuTu = {}; saveCfg(); act('thứ tự mặc định'); rebuildAll(); }, 'nut-phu'), btn('Về mặc định', () => { Object.assign(CFG, { bieuTuong: 'theo', mauIcon: 'mau', coChu: 1, matDo: 'gon', nen: 'dac', size: 'm', boCuc: 'duoi' }); saveCfg(); act('giao diện mặc định'); rebuildAll(); }, 'nut-phu')));
},
uh(a) {
if (!CFG.daThamUH) { CFG.daThamUH = true; saveCfg(); }
const say = el('div', S.sub + ';text-align:center;min-height:1.2em');
const the = el('div', 'display:flex;gap:10px;align-items:center;padding:8px 10px;border-radius:12px;background:linear-gradient(160deg,#f6f1d8,#e3f2cf);border:1.5px solid #7aa35a');
const qr = el('img', 'width:144px;height:auto;flex:0 0 auto;border-radius:8px;border:1px solid #cdb994;cursor:zoom-in;background:#fff'); qr.alt = 'Mã QR Vietcombank mời Mèo Lão Tổ chén trà'; qr.draggable = false; qr.src = QR_THE;
const im = new Image(); im.src = QR_THE;
qr.onclick = () => { const o = el('div', 'position:fixed;inset:0;z-index:2147482700;background:rgba(0,0,0,.72);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;cursor:zoom-out'); const big = el('img', 'width:min(90vw,440px);height:auto;border-radius:10px;background:#fff'); big.src = QR_THE;
o.append(big, el('div', 'color:#fff;text-align:center;padding:0 16px;' + F(14), '📸 Chụp màn hình để lưu mã · chạm để đóng')); o.onclick = () => o.remove(); document.body.append(o); act('phóng QR'); };
const ph = el('div', 'flex:1;min-width:0;display:grid;gap:5px');
ph.append(el('div', 'font-weight:700;color:var(--chu-do,#7a1f1a);' + F(14), '☕ Trà đạo cùng Mèo Lão Tổ'), el('div', S.sub, 'Quét bằng app ngân hàng · chạm mã để phóng to, chụp màn hình'));
const luu = btn('💾 Lưu ảnh QR', () => { act('lưu ảnh QR'); const c = document.createElement('canvas'); c.width = im.naturalWidth || 540; c.height = im.naturalHeight || 598;
safe(() => { c.getContext('2d').drawImage(im, 0, 0); c.toBlob(async (bl) => { if (!bl) { say.textContent = 'Máy không cho lưu, đạo hữu chụp màn hình mã nhé.'; return; }
try { const f = new File([bl], 'meo-lao-to-qr.png', { type: 'image/png' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'QR Mèo Lão Tổ' }); say.textContent = 'Chọn "Lưu hình ảnh" để vào mục Ảnh. Mở app ngân hàng → Quét QR → chọn ảnh.'; return; } } catch (e) { if (e && e.name === 'AbortError') return; }
const u = URL.createObjectURL(bl); const l = document.createElement('a'); l.href = u; l.download = 'meo-lao-to-qr.png'; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
say.textContent = 'Đã tải ảnh. Hoặc chạm vào mã để phóng to rồi chụp màn hình.'; }, 'image/png'); }); }, 'nut-chinh');
const chep = btn('📋 Chép số TK', () => { const ok = safe(() => { navigator.clipboard.writeText(STK_MLT.so); return true; }, false);
say.textContent = ok ? 'Đã chép số tài khoản (' + STK_MLT.bank + '), dán vào app ngân hàng.' : 'Máy không cho chép, đạo hữu quét mã QR nhé.'; act('chép số TK'); }, 'nut-phu');
for (const b of [luu, chep]) { b.style.minHeight = '40px'; b.style.width = '100%'; }
ph.append(luu, chep); the.append(qr, ph); a.append(the, say);
a.append(el('div', S.txt + ';text-align:center', 'Mod là quà tặng đạo hữu, dùng thoải mái. Thấy hợp thì mời Mèo một chén trà, Mèo vá mod chăm hơn 🐱'));
const vd = el('div', 'margin-top:4px;border-radius:14px;padding:3px;background:linear-gradient(135deg,#b8860b,#f7dc6f,#b8860b,#f3d36b)');
const vi = el('div', 'border-radius:11px;padding:9px 10px 8px;background:radial-gradient(ellipse at top,#fffaf0,#f6ecd2 70%);display:grid;gap:5px');
vi.append(el('div', 'text-align:center;font-weight:700;letter-spacing:.5px;color:#7a1f1a;' + F(15), '🏆 BẢNG VINH DANH 🏆'), el('div', 'text-align:center;font-style:italic;color:#8a6b4a;margin-top:-4px;' + F(10.5), 'Đạo hữu hộ đạo · giúp mod sống lâu'));
const mo = CFG.vdMo === true; const ds = VINH_DANH.length > 3 && !mo ? VINH_DANH.slice(0, 3) : VINH_DANH;
for (const [ic, ten, tag, top] of ds) { const r = el('div', 'display:flex;align-items:center;gap:8px;border-radius:9px;' + (top ? 'padding:7px 10px;background:linear-gradient(90deg,#7a1f1a,#a83226);color:#fff4d6;border:1.5px solid #e8b93a;box-shadow:0 2px 8px rgba(122,31,26,.35)' : 'padding:5px 10px;background:#fffdf6;border:1px solid #dcc79c'));
const t = el('div', 'min-width:0'); t.append(el('div', 'font-weight:700;' + F(top ? 15 : 13.5), ten), el('div', F(10.5) + ';color:' + (top ? '#f7dc6f' : '#8a6b4a'), tag));
r.append(el('div', 'width:24px;text-align:center;' + F(top ? 21 : 16), ic), t); vi.append(r); }
if (VINH_DANH.length > 3) { const xt = el('div', 'text-align:center;cursor:pointer;font-weight:700;color:#7a1f1a;' + F(12), mo ? '▴ Thu gọn' : '▾ Xem thêm (' + (VINH_DANH.length - 3) + ')'); xt.onclick = () => { CFG.vdMo = !mo; saveCfg(); rebuildAll(); }; vi.append(xt); }
vi.append(el('div', 'text-align:center;color:#5a4a3a;' + F(11), 'Mèo cùng tân thủ cảm tạ các đạo hữu 🙏🐱')); vd.append(vi); a.append(vd);
const gb = btn('❤ Ủng hộ tác giả game', () => { const ok = safe(() => { TT.hud.getState().moHopPhu('ung-ho'); return true; }, false); if (!ok) toast('Mở ở màn đầu game: nút Ủng hộ tác giả.'); else if (WIN) WIN.close(); act('mở ủng hộ game'); }, 'nut-nho');
const gr = el('div', S.card + ';display:flex;flex-wrap:wrap;gap:8px;align-items:center'); gr.append(el('span', S.txt + ';flex:1 1 12em', 'Hải Quân · Bấc Team làm ra Vạn Kiếp Tu Tiên. Mã QR lấy thẳng từ game.'), gb); a.append(gr);
a.append(fold('uh_cam_on', '🙏 Cảm ơn', 'Tác giả game, mod tham khảo, các đạo hữu', (b) => {
for (const t of ['Hải Quân · Bấc Team: làm game và mở cửa cho mod.', 'Minhndt3 (Trợ Lý Vạn Kiếp): ý tưởng tự săn, Luân Hồi, kinh mạch, bản mệnh. Mã viết lại.', 'Thần Thức Online, Tìm Vật Phẩm, Cẩm nang tân thủ, Wiki VKTT.', 'Các đạo hữu nhóm Cộng đồng game Vạn Kiếp Tu Tiên đã góp ý, thử lỗi.'])
b.append(el('div', S.txt, '· ' + t)); }));
const b1 = btn('👥 Nhóm Facebook', () => moLink(FB_GROUP, 'nhóm Facebook'), 'nut-nho'); const b2 = btn('💬 Góp ý Discord', () => moLink(DISCORD, 'Discord'), 'nut-nho');
for (const b of [b1, b2]) { b.style.minHeight = '40px'; b.style.flex = '1 1 0'; } const r3 = row(b1, b2); r3.style.flexWrap = 'nowrap'; a.append(r3);
a.append(el('div', S.sub + ';text-align:center', 'Mod chạy offline, không thu dữ liệu.'));
},
ct(a, ctx, again) {
safe(() => kyNghe(a, ctx));
const nv = ctx.run.nhanVat; const tui = nv.tuiDo || {}; const known = new Set(nv.donPhuong || []); const eco = ECO(); const ban = eco.TY_LE_BAN ?? 0.6; const drift = eco.PRICE_DRIFT ?? 0.2;
const all = [...(ctx.content.donPhuong?.values?.() || [])];
if (!all.length) { a.append(lock('Chưa đọc được phương chế tạo', 'bản game này không có bảng donPhuong')); return; }
const q = input('🔍 Tìm theo thành phẩm hoặc nguyên liệu (vd: hồi xuân, chu sa)', lsGet('ctq', ''));
const bar = el('div', 'display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px'); let ng = lsGet('ctn', ''); let onlyKnown = lsGet('ctk', false);
const res = el('div', 'display:grid;grid-template-columns:minmax(0,1fr);gap:5px');
const mk = () => { bar.replaceChildren(); for (const [k, l] of [['', 'Tất cả']].concat(Object.entries(NGHE))) { const b = btn(l, () => { ng = k; lsSet('ctn', k); mk(); draw(); }, ng === k ? 'nut-chinh' : 'nut-phu'); b.style.whiteSpace = 'normal'; b.style.padding = '5px 2px'; b.style.fontSize = '12px'; bar.append(b); } };
const kb = btn('', () => { onlyKnown = !onlyKnown; lsSet('ctk', onlyKnown); kb.textContent = (onlyKnown ? '☑' : '☐') + ' Chỉ phương đã học (' + known.size + ')'; draw(); }, 'nut-nho'); kb.textContent = (onlyKnown ? '☑' : '☐') + ' Chỉ phương đã học (' + known.size + ')';
const price = (id) => safe(() => ctx.content.items.get(id)?.gia, 0) || 0;
let sx = lsGet('cts', 'lam'); const duNL = (d) => (d.chu || []).every((c) => (tui[c.id] || 0) >= (c.so || 1)) && known.has(d.id);
const laiOf = (d) => Math.round(price(d.ra) * ban) - (d.chu || []).reduce((s2, c) => s2 + price(c.id) * (c.so || 1), 0) - (d.linh_thach || 0);
const sapXep = (arr) => sx === 'pham' ? [...arr].sort((x, y) => (ctx.content.items.get(y.ra)?.pham_cap || 0) - (ctx.content.items.get(x.ra)?.pham_cap || 0)) : sx === 'lai' ? [...arr].sort((x, y) => laiOf(y) - laiOf(x)) : sx === 'lam' ? [...arr].sort((x, y) => (duNL(y) - duNL(x)) || (known.has(y.id) - known.has(x.id))) : arr;
const sxBox = hang('Xếp theo', 'Làm được: đủ nguyên liệu và đã học lên đầu. Phẩm: thành phẩm phẩm cao trước. Lãi: giá bán ước tính trừ giá gốc nguyên liệu, cao trước.', chonNut([['lam', 'Làm được'], ['pham', 'Phẩm'], ['lai', 'Lãi'], ['', 'Gốc']], (v) => sx === v, (v) => { sx = v; lsSet('cts', v); draw(); }));
const draw = () => {
lsSet('ctq', q.value); res.replaceChildren(); const nq = norm(q.value); let n = 0; const lim = draw.lim || 12;
for (const d of sapXep(all)) {
if (ng && d.nghe !== ng) continue; if (onlyKnown && !known.has(d.id)) continue;
if (nq && !norm(d.ten + ' ' + itemName(ctx, d.ra) + ' ' + (d.chu || []).map((c) => itemName(ctx, c.id)).join(' ')).includes(nq)) continue;
if (++n > lim) break;
const out = ctx.content.items.get(d.ra); const cost = (d.chu || []).reduce((s2, c) => s2 + price(c.id) * (c.so || 1), 0) + (d.linh_thach || 0); const sell = Math.round(price(d.ra) * ban);
const lai = cost > 0 ? Math.round(((sell - cost) / cost) * 100) : null; const enough = (d.chu || []).every((c) => (tui[c.id] || 0) >= (c.so || 1));
const head = (known.has(d.id) ? '' : '🔒 ') + (NGHE[d.nghe] || d.nghe).split(' ')[0] + ' ' + (out?.ten || d.ra) + (out?.pham_cap ? ' · ' + PHAM[out.pham_cap] : '');
const canMake = enough && known.has(d.id) && (Number(nv.linhThach) || 0) >= (Number(d.linh_thach) || 0);
const c = card(head, null, enough && known.has(d.id) ? 'xanh' : null, canMake ? btn('⚗ Luyện chế', openLuyenChe, 'nut-chinh') : null, icon(d.ra, 30),
(known.has(d.id) ? 'Đã học phương này.' : 'Chưa học: phải có "' + d.ten + '" mới chế được. Nguồn phương: ' + (d.nguon || []).map((x) => NGUON_DP[x] || x).join(', ') + '.') + (d.mo_ta ? '\n' + d.mo_ta : '') + (out?.mo_ta ? '\nThành phẩm: ' + out.mo_ta : ''));
for (const ci of d.chu || []) { const have = tui[ci.id] || 0; const ok = have >= (ci.so || 1);
const kinds = [...new Set(((srcReady(ctx) || new Map()).get(ci.id) || []).filter((s3) => s3.kind !== 'shelf').map((s3) => SOURCE_LABEL[s3.kind] || s3.kind))].slice(0, 3).join(', ');
const wb = whereBuyText(ctx, ci.id); const ic2 = null;
const l = line((ok ? '✓ ' : '✕ ') + itemName(ctx, ci.id) + ' ×' + (ci.so || 1) + ' · có ' + have, null, ok ? MUC.xanh : MUC.do); if (ic2) l.prepend(ic2); c.append(l);
if (!ok && wb) { const wn = whereBuyNode(ctx, ci.id, 2); if (wn) { wn.style.paddingLeft = '26px'; c.append(wn); } } else if (!ok) { const w2 = el('div', S.sub + ';padding-left:26px', (SHOP.busy ? '⏳ Đang dò kệ hàng các tiệm…' : 'Chưa thấy tiệm nào (đã khám phá) đang bày bán. ' + (kinds ? 'Kiếm qua: ' + kinds + '.' : ''))); c.append(w2); }
l.setAttribute('data-tip', itemName(ctx, ci.id) + ': giá gốc ' + num(price(ci.id)) + ' linh thạch.\n' + (wb ? 'Đang bày bán (kệ hiện tại, tiệm gần nhất trước): ' + wb.slice(2) + '.\n' : '') + (kinds ? 'Nguồn khác trong dữ liệu game: ' + kinds + '.\n' : '') + GRADE_RULE(ctx.content.items.get(ci.id)) + '\nTiệm làm mới kệ theo kỳ; món có thể hết khi bạn tới. Canh món ở thẻ Tìm đồ để được báo.'); }
const eco1 = line('💰 Phí mỗi mẻ ' + num(d.linh_thach || 0) + ' · vốn ~' + num(cost) + ' · bán ~' + num(sell) + (lai !== null ? ' · ' + (lai >= 0 ? 'lời ' : 'lỗ ') + Math.abs(lai) + '%' : ''), null, lai === null ? null : lai >= 20 ? MUC.xanh : lai >= 0 ? MUC.vang : MUC.do);
eco1.setAttribute('data-tip', 'Ước tính theo giá gốc trong dữ liệu game: vốn = tổng giá gốc nguyên liệu + phí mẻ; bán = giá gốc thành phẩm × ' + ban + ' (tỉ lệ bán của game). Giá thật ở tiệm lệch khoảng ±' + Math.round(drift * 100) + '%, bán dồn một món nhiều thì giá giảm (thị trường bão hòa). Nguyên liệu tự hái, tự săn thì vốn thấp hơn nhiều.');
c.append(eco1); res.append(c);
}
if (!n) res.append(el('div', S.sub, 'Không thấy phương nào.')); else if (n > lim) res.append(row(btn('Xem thêm 12 phương', () => { draw.lim = lim + 12; safe(draw); }, 'nut-nho'), el('span', S.sub, 'hoặc gõ chữ để lọc')));
};
let qt = null; q.oninput = () => { clearTimeout(qt); draw.lim = 12; qt = setTimeout(() => safe(draw), 250); };
if (!SHOP.idx || SHOP.key !== seedKey() + '|' + Math.floor(ctx.run.nam)) buildShopIndex(ctx, again);
mk(); a.append(el('div', S.sub, 'Đủ ' + all.length + ' phương của game. 🔒 là phương chưa học. Viền xanh: đã học và đủ nguyên liệu, chế được ngay (cần đan lô / chỗ luyện như game yêu cầu).'), q, bar, row(kb), sxBox, res); draw();
},
qdv(a, ctx, again) {
safe(() => nhacDau(a, ctx, 'qd'));
const run = ctx.run; const nv = run.nhanVat; const nam = run.nam; const g = G();
safe(() => suKienDangGap(a, ctx)); safe(() => viecDaNhan(a, ctx));
safe(() => { const L = phuTT(ctx); if (!L.length) return; const c = card('🌀 Truyền tống phù', L.map((x) => x.ten + ' ×' + x.n + ' · tầm ' + (x.tam || '?')).join('\n') + '\nChạm để dùng: game mở màn chọn nơi đến (chỉ tới nơi đã khám phá, trong tầm).'); c.append(row(...L.map((x) => btn('🌀 ' + x.ten, () => dungPhuTT(ctx, x), 'nut-nho')))); a.append(c); });
const sit = [];
if (run.truyDuoi) sit.push(['do', 'Đang bị truy đuổi', 'Đi xa khỏi kẻ đuổi, vào thành có người canh giữ, hoặc quay lại đánh nếu game dự đoán thắng.']);
if (Number(nv.thuongThe) > 0) sit.push(['vang', 'Đang bị thương', 'Bế quan dưỡng thương hoặc dùng đan trị thương trước khi đánh tiếp; thua khi trọng thương có thể mất mạng.']);
if (Object.keys(nv.choCat || {}).length) sit.push(['vang', 'Túi đầy', 'Đồ mới đang được game để riêng chờ cất: bán bớt ở tiệm, cất vào kho động phủ, hoặc vứt món rẻ.']);
if ((Number(nv.linhThach) || 0) < 100) sit.push(['vang', 'Sắp hết linh thạch', 'Bán bớt đồ thừa ở tiệm, làm việc tông giao, săn yêu thú lấy nguyên liệu bán.']);
if (Number(nv.binhCanh) > 0) sit.push(['vang', 'Kẹt bình cảnh', 'Xem Tu luyện → Mục tiêu → Bình cảnh: đan phá bình cảnh đúng cảnh giới và tiệm đang bán.']);
a.append(nhomT('Gặp chuyện thì làm gì'));
if (sit.length) for (const [m, t, x] of sit) a.append(card(t, x, m)); else a.append(el('div', S.sub, '🟢 Lúc này không có chuyện gì cần lo.'));
a.append(fold('qd_tinhhuong', '📖 Cẩm nang tình huống', 'Bị truy sát, bị thương, túi đầy, hết linh thạch, sắp hết thọ, kẹt bình cảnh', (b) => {
for (const [t, x] of [['Bị truy đuổi', 'Đi xa, vào thành có người canh, hoặc đánh nếu game dự đoán thắng. Tự săn của mod tự dừng khi bị truy đuổi.'], ['Bị thương', 'Bế quan dưỡng thương hoặc dùng đan trị thương. Đừng đột phá lúc bị thương: thất bại có thể chết.'],
['Túi đầy', 'Bán, cất kho động phủ, vứt đồ rẻ. Đồ mới vẫn được giữ riêng chờ cất.'], ['Hết linh thạch', 'Bán đồ thừa, làm việc tông giao, săn yêu thú lấy nguyên liệu bán.'],
['Sắp hết thọ', 'Đột phá lên cảnh giới mới để được cộng thọ, hoặc tìm đan tăng thọ.'], ['Kẹt bình cảnh', 'Dùng đan phá bình cảnh đúng cảnh giới khi bế quan, hoặc chờ cơ duyên.']]) b.append(el('div', S.txt, '· ' + t + ': ' + x)); }));
const LV = { an_toan: '🟢', ngang_suc: '🟡', hiem: '🔴', tu_dia: '🟣' };
const tam = safe(() => C('kernel/realms').CANH_GIOI[nv.canhGioi].tamDiLai, null); const W = ctx.world || safe(() => TT.game.readCtx().world, null);
const inRange = (sl) => (W && W.distance && typeof tam === 'number') ? safe(() => W.distance(run.viTri, sl) <= tam, false) : visible(ctx, sl);
const ev = []; for (const n of Object.values(run.nodes || {})) { if (!n || !n.encounter || run.active?.slot === n.slot || !inRange(n.slot)) continue; if (n.hetHanNam !== undefined && n.hetHanNam <= nam) continue;
const ty = travelY(ctx, n.slot); if (typeof ty !== 'number') continue; ev.push({ n, ty, lv: regionLevel(ctx, n.slot), def: safe(() => ctx.content.encounters.get(n.encounter), null) }); }
const lon = (x) => (CFG.suKienThuong !== false && (safe(() => bigOfEnc(ctx.content, x.def), []) || []).length ? 1 : 0); ev.sort((p, q) => (lon(q) - lon(p)) || (p.ty - q.ty));
a.append(nhomT('Sự kiện trong tầm (dấu ? trên bản đồ) · ' + ev.length));
if (!ev.length) a.append(el('div', S.sub, 'Không có sự kiện nào trong tầm đi lại của bạn lúc này.'));
const evMo = !!OPEN.qd_ev; const evN = evMo ? 20 : 3;
for (const x of ev.slice(0, evN)) { const l = line((LV[x.lv] || '⚪') + ' ' + (x.def?.ten || 'Sự kiện') + ' · ' + placeName(ctx, x.n.slot) + ' · ' + diMat(x.ty) + (x.n.hetHanNam ? ' · còn ' + yrs(x.n.hetHanNam - nam) : '') + (CFG.suKienThuong !== false && bigOfEnc(ctx.content, x.def).length ? ' · 💎 ' + bigOfEnc(ctx.content, x.def).join(' · ') : ''), goBtn(ctx, x.n.slot), MUC_MAU[x.lv]);
l.setAttribute('data-tip', (MUC_TEN[x.lv] || 'Chưa rõ mức hiểm') + ': màu theo mức nguy hiểm game tính cho vùng đó. Mod chỉ liệt kê, không vẽ lên bản đồ.'); a.append(l); }
if (ev.length > evN) { const b = btn(evMo ? 'Thu gọn ▴' : 'Xem thêm ' + (Math.min(ev.length, 20) - evN) + ' ▾', () => { OPEN.qd_ev = !evMo; lsSet('open', OPEN); again(); }, 'nut-nho'); a.append(row(b)); } else if (evMo && ev.length > 3) a.append(row(btn('Thu gọn ▴', () => { OPEN.qd_ev = false; lsSet('open', OPEN); again(); }, 'nut-nho')));
if (evMo && ev.length > 20) a.append(el('div', S.sub, '… còn ' + (ev.length - 20) + ' sự kiện xa hơn.'));
a.append(nhomT('Tiệm và chỗ bế quan gần'));
const near = []; for (const [sl] of Object.entries(run.noiChon || {}).filter(([, v]) => v && v.chuNhan === 'nguoi_choi' && v.dongPhu)) near.push(['🏠 Động phủ của bạn', sl]);
const tmS = run.tongMon?.slot; if (tmS) near.push(['🏯 Tông môn của bạn', tmS]);
if (!SHOP.idx) { safe(() => buildShopIndex(ctx, () => again())); a.append(el('div', S.sub, '⏳ Đang dò các tiệm đã khám phá…')); }
else { const seen = new Set(); const sh = []; for (const l of SHOP.idx.values()) for (const x of l) { const k = x.ten + '|' + x.slot; if (seen.has(k)) continue; seen.add(k); sh.push(x); }
sh.map((x) => ({ ...x, y: travelY(ctx, x.slot) })).filter((x) => typeof x.y === 'number').sort((p, q) => p.y - q.y).slice(0, 6).forEach((x) => near.push(['🏪 ' + x.ten, x.slot])); }
for (const [t, sl] of near) { const ty = travelY(ctx, sl); a.append(line(t + ' · ' + placeName(ctx, sl) + (typeof ty === 'number' ? ' · ' + diMat(ty) : ''), goBtn(ctx, sl))); }
const ts = safe(() => (g.targetHuntBlock && !g.targetHuntBlock()) ? g.huntTargets() : [], []) || [];
if (ts.length) { a.append(nhomT('Yêu thú ở đây')); for (const t of ts.slice(0, 8)) { const lv = ruiRo(t.id, false); a.append(line((LV[lv] || '⚪') + ' ' + t.ten + ' · ' + (MUC_TEN[lv] || '?') + ' · lần dấu ~' + yrs(t.months / 12), null, MUC_MAU[lv])); }
a.append(el('div', S.sub, 'Muốn săn tự động: Tự động → Tự săn.')); }
},
pbv(a, ctx) {
const nv = ctx.run.nhanVat; const nt = nv.natal; const ct = ctx.content; const N = C('character/natal'); const NR = C('character/natalRunes'); const BN = C('balance/natal');
const TANG = C('progress/natal_hooks').TEN_TANG || ['Tầng 1', 'Tầng 2', 'Tầng 3', 'Viên mãn']; const TEXP = BN.NATAL_TIER_EXP || [0, 30, 90, 200]; const GN = NR.RUNE_GROUP_NAME || {}; const MAXL = BN.NATAL_RUNE_MAX_LEVEL || 4;
const ok = (t, x) => line('✓ ' + t + (x ? ': ' + x : ''), null, MUC.xanh); const no = (t, x) => line('· ' + t + ': ' + x, null, 'var(--muc-nhat)');
if (nt) {
const tier = safe(() => N.natalTier(nt.exp), 0); const nx = TEXP[tier + 1]; const maxG = safe(() => N.maxGradeForRealm(nv.canhGioi), null); const slots = safe(() => N.natalSlotCount(nt), null);
const c = card('Bản mệnh: ' + itemName(ctx, nt.item), [PHAM[nt.grade] ? PHAM[nt.grade] + ' phẩm' + (maxG ? (nt.grade >= maxG ? ' (tối đa ở cảnh giới này)' : ' · cảnh giới này lên được tới ' + PHAM[maxG]) : '') : '', TANG[tier] + (nx ? ' · tâm huyết ' + num(nt.exp) + '/' + num(nx) + ' để lên ' + TANG[tier + 1] : ' · tâm huyết ' + num(nt.exp)), slots !== null ? 'ô khắc văn ' + (nt.runes || []).length + '/' + slots : ''].filter(Boolean).join('\n'), 'xanh', null, icon(nt.item, 34), 'Bản mệnh lớn theo bạn: thắng trận, đột phá, Huyết luyện cho thêm tâm huyết; đủ Viên mãn thì Dưỡng giai lên phẩm. Số liệu đọc thẳng từ game.');
if (safe(() => N.isNatalDamaged(nv), false)) c.append(line('⚠ Bản mệnh đang chấn tổn: chiêu và văn tạm tắt. Tĩnh dưỡng ở bảng Bản mệnh của game.', null, MUC.do));
a.append(c);
const idle = Object.keys(nv.natalRunes || {}).filter((id) => id !== nt.innate?.id && !(nt.runes || []).includes(id));
const nDv = (nt.innate ? 1 : 0) + (nt.runes || []).length + idle.length;
a.append(fold('pb_divan', '✒ Dị văn (' + nDv + ')', 'Bẩm sinh, đang khắc, đã ngộ chưa khắc · chạm để xem', (a) => {
const rl = (id, tag) => { const lo = safe(() => N.runeLore(nv, id), null) || {}; const R0 = NR.RUNES?.[id] || {}; const lv = lo.level ?? 0;
const ch = safe(() => N.runeUpgradeChance(lo), null); const full = lv >= MAXL;
const r = card((R0.name || id) + ' · bậc ' + lv + '/' + MAXL + (tag ? ' · ' + tag : ''), [GN[R0.group] ? 'Nhóm ' + GN[R0.group] : '', safe(() => NR.describeRune(id, lv, lo.mutant), '') || '', full ? 'Đã đầy bậc' : typeof ch === 'number' ? 'Bồi lên bậc kế: ' + Math.round(ch * 100) + '%' : ''].filter(Boolean).join(' · '), null);
return r; };
if (nt.innate) a.append(rl(nt.innate.id, 'bẩm sinh'));
for (const id of nt.runes || []) a.append(rl(id, 'đang khắc'));
for (const id of idle) { const blk = safe(() => N.engraveBlock(nv, id, NR.RUNES), null); const r = rl(id, 'đã ngộ, chưa khắc'); r.style.borderLeft = '4px solid ' + (blk ? MUC.vang : MUC.xanh); r.append(el('div', S.sub, blk ? 'Chưa khắc được: ' + blk : 'Khắc được ngay' + (safe(() => N.engraveCost(nv, id), 0) ? ' (tốn ' + num(N.engraveCost(nv, id)) + ' linh thạch)' : ' (miễn phí)') + ' ở bảng Bản mệnh của game.')); a.append(r); }
}));
a.append(nhomT('Việc làm được'));
const asc = safe(() => N.ascendBlock(nv), 'Không đọc được'); const q = safe(() => N.ascendQuote(nv, nt), null);
a.append(asc ? no('Dưỡng giai (lên phẩm)', asc) : ok('Dưỡng giai lên ' + (PHAM[nt.grade + 1] || '') + ' phẩm', q ? 'tốn ' + num(q.stone) + ' linh thạch, ' + yrs(q.years) + ', đốt tinh huyết ' + num(q.essence) + ' năm thọ, thất bại ' + q.failPercent + '%' : ''));
const tp = safe(() => N.temperBlock(nv), 'Không đọc được'); a.append(tp ? no('Huyết luyện', tp) : ok('Huyết luyện', 'đốt tinh huyết lấy thêm tâm huyết cho bản mệnh'));
const dv = safe(() => N.devourLeft(nv), null); if (typeof dv === 'number') a.append(dv > 0 ? ok('Nuốt pháp khí', 'còn ' + dv + ' lần ở cảnh giới này') : no('Nuốt pháp khí', 'hết lượt ở cảnh giới này'));
{ const pkT = Object.keys(nv.tuiDo || {}).filter((id) => (nv.tuiDo[id] || 0) > 0 && id !== nt.item && safe(() => ct.items.get(id)?.loai === 'phap_khi', false)).map((id) => ct.items.get(id))
.map((it) => ({ it, d: safe(() => N.devourPoints(nt, it.pham_cap), 0) || 0, pool: safe(() => NR.runePoolOf(it), []) || [] })).sort((x, y) => y.d - x.d);
if (pkT.length) a.append(fold('pb_nuot', '🍽 Nên nuốt món nào (' + pkT.length + ' pháp khí trong túi)', (typeof dv === 'number' ? 'Năm nay còn ' + dv + ' lượt' : '') + ' · xếp theo điểm tâm huyết', (b) => {
for (const x of pkT.slice(0, 8)) { const van = x.pool.map((id) => NR.RUNES?.[id]?.name).filter(Boolean); const moi = x.pool.filter((id) => !(nv.natalRunes || {})[id]);
b.append(card(x.it.ten, (PHAM[x.it.pham_cap] || '') + ' phẩm · +' + num(x.d, 1) + ' điểm' + (x.d < (safe(() => N.devourPoints(nt, nt.grade), 0) || 0) * 0.6 ? ' (thấp hơn ≥3 phẩm: chỉ 50%)' : '') + (van.length ? '\nCó thể ngộ: ' + van.slice(0, 5).join(', ') + (moi.length ? ' · ' + moi.length + ' văn chưa có' : '') : ''), moi.length ? 'xanh' : null, null, icon(x.it.id, 28))); }
b.append(el('div', S.sub, 'Nuốt ở bảng Bản mệnh của game. Món nhiều văn chưa có (viền xanh) giúp mở dị văn mới.')); })); }
const coViec = !asc || !tp || (typeof dv === 'number' && dv > 0) || idle.some((id) => !safe(() => N.engraveBlock(nv, id, NR.RUNES), 'x'));
if (coViec) a.append(goiY('pb_lam', card(null, 'Có việc làm được ngay ở bảng Bản mệnh của game (trong bảng Nhân vật).', 'xanh'), lamNut('Mở Bản mệnh', 'character', ['vật cùng mệnh', itemName(ctx, nt.item)])));
a.append(el('div', S.sub, 'Mod chỉ xem và chỉ chỗ, không đổi gì.'));
} else a.append(lock('Chưa có bản mệnh', nv.canhGioi < 2 ? 'Từ Trúc Cơ mới tế luyện được pháp khí làm bản mệnh' : 'Chọn một pháp khí hợp ý, Tế luyện ở bảng Bản mệnh của game'));
const pk = Object.entries(nv.tuiDo || {}).filter(([id]) => safe(() => ct.items.get(id)?.loai === 'phap_khi', false));
a.append(fold('pb_tui', '🗡 Pháp khí trong túi (' + pk.length + ')', pk.length ? 'Xếp theo phẩm · chạm để xem' : 'Chưa có pháp khí nào', (a) => {
if (!pk.length) a.append(el('div', S.sub, 'Chưa có pháp khí nào trong túi.'));
for (const [id, n] of pk.sort((p, q2) => (ct.items.get(q2[0])?.pham_cap || 0) - (ct.items.get(p[0])?.pham_cap || 0)).slice(0, 30)) { const it = ct.items.get(id); const cg = it.canh_gioi; const dung = cg === undefined || cg <= nv.canhGioi;
a.append(card(it.ten + (n > 1 ? ' ×' + n : ''), [PHAM[it.pham_cap] ? PHAM[it.pham_cap] + ' phẩm' : '', cg !== undefined ? (dung ? '✓ dùng được' : 'cần ' + realmName(cg, 0).replace(/ Sơ kỳ$/, '')) : ''].filter(Boolean).join(' · '), dung ? null : 'vang', null, icon(id, 30))); }
}));
const tb = Object.entries(nv.trangBi || {}); if (tb.length) { a.append(nhomT('Dụng cụ đang dùng')); a.append(el('div', S.txt, tb.map(([, id]) => itemName(ctx, id)).join(' · '))); }
a.append(el('div', S.sub, 'Chạm vào hình món để xem thuộc tính.'));
},
nlv(a, ctx) {
const nv = ctx.run.nhanVat; const fam = nv.familiars || []; const ct = ctx.content; const FF = C('familiar/familiar'); const GR = C('familiar/growth'); const P = C('familiar/passive'); const PET = C('familiar/pet'); const CAP = C('familiar/capacity');
const HE = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ', loi: 'Lôi', bang: 'Băng', phong: 'Phong', am: 'Ám', quang: 'Quang' };
const TK = { hien: 'Hiền', nghich: 'Nghịch', kieu: 'Kiêu', nhat: 'Nhát', tham_an: 'Tham ăn' };
const used = safe(() => CAP.familiarBagUsed(nv), fam.length); const max = safe(() => CAP.familiarBagMax(nv), null); const up = safe(() => CAP.familiarUpgradeCost(nv, ct), null);
a.append(card('Chuồng linh thú: ' + used + (max ? '/' + max : '') + ' chỗ', up ? 'Mở rộng thêm ' + up.add + ' chỗ: ' + num(up.cost) + ' linh thạch, cần ' + realmName(up.realm, 0).replace(/ Sơ kỳ$/, '') + (nv.canhGioi < up.realm ? ' (chưa đủ cảnh giới)' : nv.linhThach < up.cost ? ' (thiếu ' + num(up.cost - nv.linhThach) + ' linh thạch)' : ' (làm được ngay)') : 'Đã mở rộng tối đa.', null));
{ const RI = C('familiar/ritual'); const trung = Object.keys(nv.tuiDo || {}).filter((id) => (nv.tuiDo[id] || 0) > 0 && safe(() => ct.items.get(id)?.loai === 'trung_thu', false));
const tenBac = (r, i) => safe(() => FF.aptitudeLabel({ kind: r.loai, aptitude: i + 1 }), null) || ('Bậc ' + (i + 1));
const tl = (p) => (p >= 0.1 ? Math.round(p * 100) : Math.round(p * 1000) / 10) + '%';
const moNL = () => { act('mở ngự linh để ấp'); WIN.close(); setTimeout(() => { const b = [...document.querySelectorAll('button')].find((x) => /Ngự linh/.test(x.textContent || '') && !x.closest('.htt-win,.htt-root')); if (b) b.click(); else toast('Nhấn phím P (Ngự linh) để ấp.'); }, 80); };
if (trung.length && RI.ritualAptitudeOdds) a.append(fold('nl_trung', '🥚 Trứng trong túi (' + trung.length + ')', 'Huyết mạch cao nhất ra được · chạm Ấp xem chi tiết', (b) => {
for (const id of trung) { const rits = [...(ct.rituals?.values?.() || [])].filter((r) => safe(() => id in RI.ritualMains(ct, r), false));
for (const r of rits.slice(0, 2)) { const od = safe(() => RI.ritualAptitudeOdds(ct, r, id, []), null); if (!Array.isArray(od)) continue;
let top = -1; od.forEach((p, i) => { if (p > 0.0005) top = i; }); if (top < 0) continue;
const h = el('div', 'display:flex;gap:6px;align-items:center;padding:4px 0;border-top:1px solid var(--vien-hud,#cbbd9f)'); const ic = safe(() => icon(id, 26), null); if (ic) h.append(ic);
const t = el('div', 'flex:1;min-width:0;display:grid'); t.append(el('span', 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;' + F(13), itemName(ctx, id) + (nv.tuiDo[id] > 1 ? ' ×' + Math.floor(nv.tuiDo[id]) : '') + (rits.length > 1 ? ' · ' + (r.ten || r.id) : '')), el('span', S.sub, 'Cao nhất: ' + tenBac(r, top) + ' ' + tl(od[top]) + (safe(() => RI.isRareEgg(ct, id), false) ? ' · ✨ hiếm' : '')));
const ct2 = el('div', 'display:none;padding:2px 0 6px 32px;gap:3px'); const nut = btn('Ấp ▸', () => { const mo = ct2.style.display === 'none'; ct2.style.display = mo ? 'grid' : 'none'; nut.textContent = mo ? 'Ấp ▴' : 'Ấp ▸';
if (mo && !ct2.childNodes.length) safe(() => {
ct2.append(el('div', F(12.5), od.map((p, i) => [p, i]).filter(([p]) => p > 0.0005).map(([p, i]) => tenBac(r, i) + ' ' + tl(p)).join(' · ')));
const ry = safe(() => RI.ritualYears(ct, r, id), null); const gia = safe(() => RI.ritualCost(ct, r, id), null);
ct2.append(el('div', S.sub, (typeof ry === 'number' ? 'Ấp mất ' + yrs(ry) : '') + (gia ? ' · kèm ' + num(gia) + ' linh thạch' + (nv.linhThach < gia ? ' (thiếu)' : '') : '') + (r.loai !== 'linh_thu' ? ' · cần công pháp triệu hồi đúng loại trên lưới' : '')));
const cao = (o) => (Array.isArray(o) ? o.slice(3).reduce((x, y) => x + y, 0) : 0); const goc = cao(od);
const pl = (safe(() => RI.ritualAuxOptions(ct, r, id), null) || []).map((x) => ({ x, v: cao(safe(() => RI.ritualAptitudeOdds(ct, r, id, [x]), null)) - goc })).filter((o) => o.v > 0.0005).sort((p, q) => q.v - p.v).slice(0, 3);
ct2.append(el('div', S.sub, 'Từ ' + tenBac(r, 3) + ' trở lên: ' + tl(goc) + (pl.length ? '' : ' · không có phụ liệu nào tăng thêm')));
const sl = Math.floor(nv.tuiDo[id] || 0); if (sl > 1) { const L3 = []; for (let i = 3; i <= top && L3.length < 3; i++) { const c = od.slice(i).reduce((x, y) => x + y, 0); if (c > 0.0005) L3.push(tenBac(r, i) + ' trở lên ' + tl(1 - Math.pow(1 - c, sl))); }
if (L3.length) ct2.append(el('div', F(12.5) + ';font-weight:700', 'Ấp hết ' + sl + ' quả, khả năng có ít nhất 1 con: ' + L3.join(' · '))); }
for (const o of pl) { const co = nv.tuiDo[o.x] || 0; ct2.append(row(el('span', 'flex:1;min-width:0;' + F(12.5), '+ ' + itemName(ctx, o.x) + ': +' + tl(o.v) + (co ? ' · có ' + co : ' · chưa có')), co ? null : btn('🔍 Tìm', () => timToi(itemName(ctx, o.x), 'mon'), 'nut-nho'))); }
ct2.append(row(btn('🥚 Mở Ngự linh để ấp', moNL, 'nut-chinh'), el('span', S.sub, 'Chọn trứng + phụ liệu ở bảng Ấp của game.'))); }); }, 'nut-nho');
h.append(t, nut); b.append(h, ct2); } }
if (CFG.heLo) b.append(el('div', S.sub, '🔮 Kết quả ấp chỉ bốc thăm lúc trứng nở (game không định sẵn), nên không đoán trước được: tỉ lệ trên là số chuẩn của game.')); })); }
a.append(nhomT('Linh thú (' + fam.length + ')'));
NL_CAM = null; if (fam.length) a.append(fold('nl_an', '🍖 Cho ăn tự động', CFG.tuAn ? 'Đang bật · giữ ≥ ' + (CFG.anGiu ?? 20) + '% linh thạch' : 'Đang tắt (chỉ nhắc)', (b) => {   // 4.3
b.append(batTat('Tự cho ăn lúc rảnh', () => !!CFG.tuAn, (v) => { CFG.tuAn = v; }, 'Mặc định tắt. Bật thì lúc không có trận/sự kiện dở, mod cho linh thú ăn liệu rẻ nhất bằng lệnh của game; dừng ở bình cảnh; không dùng đồ đang canh, đan đột phá, nguyên liệu luyện chế.'));
b.append(hang('Giữ lại tối thiểu (% linh thạch)', 'Không cho ăn nếu phần linh thạch kèm theo làm tụt dưới mức này.', soO(() => CFG.anGiu ?? 20, (v) => { CFG.anGiu = Math.max(0, Math.min(90, Math.round(v))); }, 0, 90, 5))); }));
if (!fam.length) a.append(el('div', S.sub, 'Chưa có linh thú. Thu phục khi thắng yêu thú (game hỏi), hoặc ấp trứng thú.'));
for (const f of fam.slice().sort((x, y) => (nv.petSlot === y.id) - (nv.petSlot === x.id))) {
const def = safe(() => FF.familiarDef(ct, f), null); const ten = f.ten || def?.ten || 'Linh thú'; const deo = nv.petSlot === f.id;
a.append(fold('nl_f_' + f.id, (deo ? '⚔ ' : '') + ten + (deo ? ' · đang xuất chiến' : ''), [safe(() => FF.familiarRankLabel(ct, f), ''), 'huyết mạch ' + safe(() => FF.aptitudeLabel(f), f.aptitude || '?')].filter(Boolean).join(' · '), (a) => {
const inj = safe(() => FF.injuryLevel(f), 0); const thr = safe(() => GR.stageThreshold(f), null); const kt = safe(() => GR.isBottleneck(f), false);
const c = card((deo ? '★ ' : '') + ten + (def && f.ten && f.ten !== def.ten ? ' (' + def.ten + ')' : ''), [safe(() => FF.familiarRankLabel(ct, f), ''), 'huyết mạch ' + safe(() => FF.aptitudeLabel(f), f.aptitude), HE[f.element] ? 'hệ ' + HE[f.element] : '', TK[f.temper] ? 'tính ' + TK[f.temper] : '', 'thân thiết ' + Math.round(f.bond || 0), deo ? 'đang đeo' : '', inj ? safe(() => FF.injuryName(f), 'bị thương') : ''].filter(Boolean).join(' · '), inj ? 'vang' : deo ? 'xanh' : null);
if (thr) c.append(el('div', S.sub, 'Kinh nghiệm ' + num(f.exp || 0, 1) + '/' + num(thr) + (kt ? ' · đang kẹt bình cảnh: cần đột phá giai mới lên tiếp' : '')));
safe(() => { const k = keHoachAn(ctx, f, NL_CAM || (NL_CAM = lieuCam(ctx))); if (!k.id) { if (!kt) c.append(el('div', S.sub, '🍖 Chưa cho ăn: ' + k.chan + '.')); return; }
c.append(line('🍖 Có thể cho ăn: ' + k.ten + ' ×' + k.n + (k.stone ? ' (kèm ' + num(k.stone * k.n) + ' linh thạch)' : '') + ' · liệu rẻ nhất, game tự dừng ở bình cảnh', btn('Cho ăn', async () => { if (!(await hoiChac('Cho ' + ten + ' ăn ' + k.ten + ' ×' + k.n + '?', 'Dùng đúng lệnh cho ăn của game. Đã chừa đồ đang canh, đan đột phá, nguyên liệu luyện chế, và giữ ≥ ' + (CFG.anGiu ?? 20) + '% linh thạch.'))) return; const e = safe(() => choAn(f, k), 'lỗi'); toast(e ? '⚠ ' + e : '🍖 Đã cho ăn'); NL_CAM = null; rebuildAll(); }, 'nut-nho'))); });
const ps = (f.passives || []).map((p) => (safe(() => P.passiveTierName(p), '') || '') + ' · ' + (safe(() => P.passiveText(p), '') || p.id)); if (ps.length) { c.append(el('div', S.sub, 'Thiên phú:')); for (const x of ps) c.append(el('div', S.txt, '· ' + x)); }
const sk = (f.skills || []).map((id) => safe(() => ct.chieuDich.get(id)?.ten, null) || id); if (sk.length) c.append(el('div', S.sub, 'Chiêu: ' + sk.join(', ')));
const br = safe(() => GR.evolveBranches(ct, f), []) || [];
for (const b of br) { const mats = safe(() => GR.evolveMaterials(ct, nv, f, b), b.lieu) || {}; const ch = safe(() => GR.evolveChance(ct, f, b.id), null);
const parts = Object.entries(mats).map(([id, k]) => { const co = nv.tuiDo?.[id] || 0; return itemName(ctx, id) + ' ' + Math.min(co, k) + '/' + k + (co >= k ? ' ✓' : ''); }); const du = Object.entries(mats).every(([id, k]) => (nv.tuiDo?.[id] || 0) >= k);
c.append(line('Tiến hóa → ' + (safe(() => ct.enemies.get(b.id)?.ten, b.id) || b.id) + ': ' + parts.join(' · ') + (typeof ch === 'number' ? ' · thành công ' + Math.round(ch * 100) + '%' : '') + (du ? ' · đủ nguyên liệu' : ''), null, du ? MUC.xanh : null));
if (du) goiY('nl_tien_hoa|' + f.id + '|' + b.id, c, lamNut('Tiến hóa', 'familiar', [ten])); }
if (!br.length && def) c.append(el('div', S.sub, (def.tien_hoa || []).length ? 'Chưa tới lúc tiến hóa: cần lên giai cao hơn.' : 'Loài này không có nhánh tiến hóa.'));
const mood = safe(() => PET.petMoodText(f, ctx.run.nam), ''); if (mood) c.append(el('div', S.sub + ';font-style:italic', mood));
{ const RF = C('familiar/refine'); const ds = (pl) => pl.plan.map(([id, k]) => itemName(ctx, id) + ' ×' + k).join(', ') + (pl.stones ? ' + ' + num(pl.stones) + ' linh thạch' : '');
if (RF.refinePlan) { const thr = safe(() => RF.refineThreshold(f), 0); const lock = safe(() => RF.refineLock(f), null); const done = safe(() => RF.refinedThisRealm(f), false);
if (thr > 0) { const pl = safe(() => RF.refinePlan(ct, nv, f), null); const pts = safe(() => RF.refinePoints(f), 0); const duoc = !lock && !done && pl && !pl.error && pl.items > 0;
c.append(line('⬆ Nâng huyết mạch: đã nạp ' + num(pts) + '/' + num(thr) + ' liệu' + (lock ? ' · ' + lock : done ? ' · đã nâng một bậc trong cảnh giới này của nó' : pl && pl.error ? ' · ' + pl.error : pl && pl.items ? ' · lần nạp tới: ' + ds(pl) : ''), null, duoc ? MUC.xanh : null));
if (duoc) goiY('nl_nang|' + f.id + '|' + f.realm, c, lamNut('Nâng huyết mạch', 'familiar', [ten])); }
else c.append(el('div', S.sub, '⬆ Huyết mạch đã tới trần nâng bằng liệu.'));
for (const p of f.passives || []) { const pid = p && (p.id || p); const cost = safe(() => RF.purgeCost(f, pid), 0); if (!cost) continue; const pp = safe(() => RF.purgePlan(ct, nv, f, pid), null);
c.append(line('🧹 Dòng xấu "' + ((safe(() => P.passiveText(p), '') || pid)) + '": tẩy cần ' + cost + ' liệu' + (pp && !pp.error ? ' · ' + ds(pp) : pp && pp.error ? ' · ' + pp.error : ''), null, pp && !pp.error ? MUC.vang : null)); } } }
a.append(c);
}));
}
const eggs = Object.entries(nv.tuiDo || {}).filter(([id]) => safe(() => ct.items.get(id)?.loai === 'trung_thu', false));
if ((nv.rituals || []).length) a.append(line('Đang ấp ' + nv.rituals.length + ' trứng (xem tiến độ ở bảng Ngự linh của game).', null, MUC.xanh));
if (eggs.length) a.append(fold('nl_trung_tui', '🥚 Trứng chưa ấp (' + eggs.length + ')', 'Thống kê trứng trong túi · chạm để xem', (a) => { for (const [id, n] of eggs) a.append(card(itemName(ctx, id) + (n > 1 ? ' ×' + n : ''), (PHAM[ct.items.get(id)?.pham_cap] ? PHAM[ct.items.get(id).pham_cap] + ' phẩm · ' : '') + 'ấp ở bảng Ngự linh của game (cần chỗ trống trong chuồng)', null, null, icon(id, 30))); }));
a.append(el('div', S.sub, 'Cho ăn, tiến hóa, đổi linh thú đeo: bảng Ngự linh của game (phím P). Mod chỉ xem, không đổi gì. Số liệu đọc thẳng từ game.'));
},
tmv(a, ctx) {
const g = G(); const tv = safe(() => g.tongMonView && g.tongMonView(), null);
if (!tv) { a.append(lock('Chưa vào tông môn', 'Vào tông môn (sơn môn mở tuyển, có người tiến cử…) rồi lập công tích để lên chức')); return; }
const top = el('div', S.card); top.append(el('div', 'font-weight:700;' + F(15) + ';color:var(--muc)', '🏯 ' + tv.ten), el('div', S.txt, 'Đang là: ' + (tv.capBac || '?') + (tv.congTich !== undefined ? ' · công tích ' + num(tv.congTich) : '')));
if (tv.bacKe) top.append(el('div', S.txt + ';font-weight:700;color:' + (Array.isArray(tv.thieu) && tv.thieu.length ? MUC.vang : MUC.xanh), 'Bậc kế: ' + tv.bacKe + (Array.isArray(tv.thieu) && tv.thieu.length ? ' · còn thiếu: ' + tv.thieu.join(' · ') : ' · đã đủ điều kiện')));
a.append(top);
const du = tv.law?.duty; if (du) a.append(line('📋 Việc tông giao: ' + (du.name || du.kind) + ' ' + (du.done ?? 0) + '/' + (du.need ?? '?') + (du.yearsLeft !== undefined ? ' · còn ' + yrs(du.yearsLeft) : ''), null, du.yearsLeft !== undefined && du.yearsLeft < 1 ? MUC.do : null));
if (tv.law && tv.law.guilt > 0) a.append(line('⚖ Tội trạng: ' + tv.law.guilt + (tv.law.summonAt ? ' / ' + tv.law.summonAt + ' (đủ thì bị gọi về xử)' : ''), null, MUC.do));
if (tv.dacAn) a.append(el('div', S.sub, '✨ Đặc ân: ' + tv.dacAn));
a.append(el('div', S.sub, 'Số liệu lấy thẳng từ màn Tông môn của game. Lập công tích bằng việc tông giao, nhiệm vụ ở Điện nhiệm vụ, cống nạp.'));
},
do(a, ctx, again) {
VIEWS.canh(a, ctx, again);
},
tq(a, ctx, again) {
const run = ctx.run; const nv = run.nhanVat;
const km = safe(() => fn('character/kinh_mach', 'tinhKinhMach')(nv, ctx.content), null) || {}; const bd = km.biDong || {};
const sh = safe(() => fn('combat/sheet', 'playerSheet')(nv, ctx.content), null) || {};
const pct = (v) => (typeof v === 'number' ? (v >= 0 ? '+' : '') + num(v * 100, 1) + '%' : null);
const R = C('kernel/realms'); const tmax = R.TIEU_MAX ?? 3;
const need = safe(() => R.tuViCan(nv.canhGioi, nv.tieuCanhGioi), null);
const maxTho = safe(() => fn('character/character', 'thoNguyenToiDa')(nv), null);
a.append(section('tq_cg', 'Cảnh giới và thọ', (b) => {
const con = maxTho ? maxTho - nv.tuoi : null;
b.append(kv([
['Cảnh giới', realmName(nv.canhGioi, nv.tieuCanhGioi), 'Mỗi đại cảnh giới có 4 bậc nhỏ: ' + (R.TIEU_CANH_GIOI || []).join(' → ') + '. Đầy tu vi thì lên bậc nhỏ tiếp; tới Đại viên mãn thì phải đột phá mới lên đại cảnh giới mới.'],
['Tu vi', need ? num(nv.tuVi) + ' / ' + num(need) + ' (' + Math.min(100, Math.floor((nv.tuVi / need) * 100)) + '%)' : num(nv.tuVi), 'Tu vi tăng khi bế quan, dùng đan tu luyện, hoặc qua cơ duyên. Đủ mức thì lên bậc tiếp theo.'],
['Tuổi / thọ tối đa', Math.floor(nv.tuoi) + ' / ' + (maxTho ? num(maxTho) : '?'), 'Thọ tối đa tính theo cảnh giới, thọ cộng thêm từ đan, cơ duyên. Hết thọ là hết kiếp (luân hồi).'],
['Thọ còn', con !== null ? yrs(Math.max(0, con)) : null, 'Lên đại cảnh giới mới được cộng nhiều thọ. Thọ còn ít thì ưu tiên đột phá hoặc tìm đan tăng thọ.'],
['Lịch luyện', (() => { const y = safe(() => fn('progress/lich_luyen', 'namLichLuyenCon')(nv), null); return typeof y === 'number' && isFinite(y) ? 'đủ bế quan ~' + yrs(y) : typeof nv.lichLuyen === 'number' ? num(nv.lichLuyen, 1) : null; })(), 'Số năm bế quan còn được nhờ lịch luyện, tính bằng hàm của game ở tốc độ chuẩn (chỗ linh khí khác thì lệch chút). Lịch luyện tích khi đánh trận, đi đường; có mức trần theo cảnh giới. Hết lịch luyện thì bế quan tăng tu vi rất chậm (game ghi rõ ở màn Bế quan).'],
['Bình cảnh', Number(nv.binhCanh) > 0 ? num(nv.binhCanh, 2) : null, 'Đang kẹt bình cảnh: cần đan phá bình cảnh hoặc cơ duyên để vượt qua.'],
['Linh thạch', num(nv.linhThach), 'Tiền tệ tu tiên: mua đồ, thuê chỗ bế quan, dò hỏi, đấu giá.'],
]));
}, true, 'Tu vi còn thiếu bao nhiêu, thọ còn bao lâu'));
a.append(section('tq_moi', '📖 Cho người mới: tu tiên là gì?', (b) => {
b.append(el('div', S.txt, 'Bạn là một người tu tiên: tích tu vi để lên cảnh giới cao hơn, sống lâu hơn và mạnh hơn. Hết thọ thì luân hồi sang kiếp mới. Chạm vào từng dòng để đọc thêm.'));
b.append(el('div', 'font-weight:700;color:var(--muc);' + F(13), 'Các cảnh giới (từ thấp lên cao)'));
for (let i = 0; i < (R.CANH_GIOI || []).length; i++) { const r = R.CANH_GIOI[i]; const cur = i === nv.canhGioi;
const l = el('div', S.txt + (cur ? ';font-weight:700;color:var(--chu-do,#a31d1d)' : ''), (cur ? '➤ ' : '· ') + r.ten + ' · thọ ' + num(r.thoNguyen) + ' năm' + (i > 0 ? ' · đột phá gốc ' + Math.round((r.tiLeDotPha || 0) * 100) + '%' : '') + (cur ? ' (bạn ở đây)' : ''));
l.setAttribute('data-tip', r.ten + ': thọ nguyên gốc ' + num(r.thoNguyen) + ' năm, mỗi bậc nhỏ cần khoảng ' + num(r.tuViMoiTieu) + ' tu vi trở lên. ' + (i > 0 ? 'Tỉ lệ gốc khi đột phá lên cảnh giới này: ' + Math.round((r.tiLeDotPha || 0) * 100) + '% (đan, đạo tâm, chỗ bế quan cộng thêm).' : 'Người thường, chưa tu luyện.')); b.append(l); }
const TN = new Map([...(ctx.content.thuatNgu?.values?.() || [])].map((t) => [norm(t.ten), t.nghia]));
const T = [['Tu vi', 'Lượng tu luyện tích được. Đủ mức thì lên bậc.'], ['Đột phá', 'Bước lên đại cảnh giới mới. Có tỉ lệ thành công; thất bại có thể bị thương, mất tu vi.'],
['Bình cảnh', 'Chỗ kẹt khi tu luyện, cần đan hoặc cơ duyên để vượt.'], ['Tâm ma', 'Ma niệm trong lòng. Tâm ma cao làm đột phá khó hơn.'], ['Đạo tâm', 'Ý chí tu đạo, giúp vượt tâm ma khi đột phá.'],
['Thọ nguyên', 'Số năm sống tối đa. Lên cảnh giới cao được cộng thọ.'], ['Linh căn', 'Tư chất tu luyện, quyết định tốc độ tu luyện. Thiên linh căn nhanh nhất, ngũ / tạp linh căn chậm.'],
['Thể chất', 'Thể trạng bẩm sinh, cho điểm mạnh riêng.'], ['Linh thạch', 'Tiền tệ của giới tu tiên.'], ['Kinh mạch', 'Bảng ô để đặt công pháp, pháp khí. Đặt đúng màu, nối thông về đan điền thì được cộng mạnh.'],
['Công pháp', 'Bí kíp tu luyện, đặt lên kinh mạch để tăng tu luyện và chiêu thức.'], ['Pháp khí', 'Vũ khí, bảo vật dùng trong trận, cũng đặt lên kinh mạch.'],
['Dị bảo', 'Bảo vật đặc biệt (30 món), mỗi món ở nơi riêng, thường do boss giữ. Có rồi thì game ghi nhận qua các kiếp.'],
['Khí vận', 'Vận may: tăng cơ hội gặp cơ duyên, chí bảo.'], ['Cơ duyên', 'Sự kiện may mắn ở một nơi trong một thời gian, bỏ lỡ là mất.'],
['Động phủ', 'Chỗ ở riêng: bế quan yên tĩnh, trồng linh dược, đặt trận bàn.'], ['Tông môn', 'Môn phái: cho bổng lộc, chỗ tu, nhiệm vụ.'], ['Luân hồi', 'Hết thọ thì sang kiếp mới; một phần thành tựu được giữ lại.']];
b.append(el('div', 'font-weight:700;color:var(--muc);' + F(13), 'Từ hay gặp'));
for (const [k, v] of T) { const l = el('div', S.txt, '· ' + k + ': ' + v); const g = TN.get(norm(k)); l.setAttribute('data-tip', g ? k + ' (theo game): ' + g : k + ': ' + v); b.append(l); }
}, false, 'Cảnh giới, tu vi, linh căn, dị bảo… giải thích dễ hiểu'));
a.append(section('tq_tp', 'Thiên phú', (b) => {
const tc = safe(() => ctx.content.theChat.get(nv.theChat), null);
const lcDef = safe(() => ctx.content.linhCan.get('linh_can.' + nv.linhCan?.pham), null);
const HE = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ', loi: 'Lôi', bang: 'Băng', phong: 'Phong', am: 'Ám', vo_sac: 'Vô sắc' };
b.append(kv([
['Linh căn', nv.linhCan ? (lcDef?.ten || nv.linhCan.pham) + ' · ' + (nv.linhCan.he || []).map((h) => HE[h] || h).join(', ') : null,
lcDef ? 'Linh căn nhân tốc độ tu luyện ×' + lcDef.toc_do + ', đột phá ' + (lcDef.dot_pha >= 0 ? '+' : '') + Math.round((lcDef.dot_pha || 0) * 100) + '%, tông môn ưu ái ' + (lcDef.tong_mon >= 0 ? '+' : '') + (lcDef.tong_mon || 0) + ' (số liệu của game).' : null],
['Thể chất', tc?.ten || null, tc?.mo_ta || null],
['Tốc độ tu luyện', num(safe(() => fn('character/character', 'tocDoTuLuyen')(nv, ctx.content), null), 2), 'Tốc độ game dùng khi bế quan: gồm linh căn, ngộ tính, công pháp trên kinh mạch; bị thương thì giảm.'],
['Tông môn', run.tongMon?.slot ? placeName(ctx, run.tongMon.slot) + (run.tongMon.capBac !== undefined ? ' · bậc ' + run.tongMon.capBac : '') : 'chưa có', 'Tông môn cho bổng lộc, chỗ tu luyện, nhiệm vụ. Bậc càng cao bổng lộc càng nhiều.'],
['Cống hiến', num(nv.congHien), 'Điểm cống hiến tông môn: đổi đồ trong bảo khố, cần để lên bậc.'],
['Thương thế', Number(nv.thuongThe) > 0 ? String(nv.thuongThe) : 'không', 'Bị thương làm giảm tốc độ tu luyện. Thua trận khi đang trọng thương có thể mất mạng: chữa ngay bằng đan.'],
]));
}, true, null));
a.append(section('tq_cs', 'Chỉ số', (b) => {
const eff = fn('character/stats', 'effectiveStat'); const defs = safe(() => C('character/statDefs').CHI_SO_STAT_DEFS, []) || [];
b.append(kv(defs.map((d) => { const v = eff ? safe(() => eff(nv, d.stat, ctx.content), null) : null; const g = nv.chiSo?.[d.stat]; return [d.label, (num(v) ?? num(g)) + (g !== undefined && v !== null && v !== g ? '  (gốc ' + num(g) + ')' : ''), (STAT_TIP[d.stat] || '') + (g !== undefined && v !== null && v !== g ? ' Gốc là số của nhân vật, phần chênh đến từ món trên kinh mạch.' : '')]; })));
b.append(el('div', S.sub, 'Chạm vào một dòng để xem giải thích.'));
}, true));
a.append(section('tq_an', 'Chỉ số ẩn', (b) => {
const lab = Object.fromEntries((safe(() => C('character/statDefs').SCALAR_STAT_DEFS, []) || []).map((d) => [d.key, d.label]));
b.append(kv([
[(lab.toc_do || 'Tu luyện') + ' (từ kinh mạch)', pct(bd.toc_do), 'Phần trăm tốc độ tu luyện cộng thêm từ công pháp, pháp khí đang thông trên kinh mạch.'],
[lab.dot_pha || 'Đột phá', pct(bd.dot_pha), 'Cộng vào tỉ lệ đột phá, từ món trên kinh mạch.'],
[lab.khang_tam_ma || 'Kháng tâm ma', pct(bd.khang_tam_ma), 'Giảm sức tâm ma khi đột phá, từ món trên kinh mạch.'],
[(lab.khi_huyet || 'Khí huyết') + ' (từ kinh mạch)', pct(bd.khi_huyet), 'Phần trăm khí huyết cộng thêm từ món trên kinh mạch.'],
[lab.ho_the || 'Hộ thể', typeof sh.guard === 'number' ? num(sh.guard * 100, 1) + '%' : pct(bd.ho_the), 'Phần sát thương bị chặn khi trúng đòn. Game có trần cho chỉ số này.'],
[lab.an_tuc || 'Liễm tức', num(bd.an_tuc), 'Thu liễm khí tức: khó bị kẻ khác phát hiện hơn.'],
['Linh lực', typeof sh.spiritMax === 'number' ? num(sh.spiritMax, 1) + ' (hồi ' + num(sh.spiritPerTurn, 1) + '/lượt)' : null, 'Năng lượng để ra chiêu. Mỗi lượt hồi một phần; chiêu tốn nhiều hơn mức hồi thì đánh lâu sẽ cạn.'],
['Pháp lực', num(sh.spellPower, 1), 'Sức mạnh của chiêu pháp thuật, tăng theo cảnh giới và món trên kinh mạch.'],
['Nhục thân', num(sh.bodyPower, 1), 'Sức mạnh của chiêu thể tu (đánh bằng thân thể).'],
['Tốc độ', num(sh.speed, 1), 'Ai cao hơn ra tay trước trong trận. Tăng theo thân pháp và cảnh giới.'],
['Thần thức (trận)', num(sh.sense), 'Thần thức dùng trong trận.'],
['Hồi phục', typeof sh.healFactor === 'number' ? '×' + num(sh.healFactor, 2) : null, 'Hệ số hồi khí huyết, tăng theo căn cốt.'],
['Số chiêu trận', (sh.skills || []).length || null, 'Số chiêu mang vào trận, gồm chiêu gốc và chiêu từ món trên kinh mạch.'],
]));
}, false, 'Tu luyện, đột phá, kháng tâm ma, hộ thể, linh lực, pháp lực…'));
const dps = Object.entries(run.noiChon || {}).filter(([, v]) => v && v.chuNhan === 'nguoi_choi' && v.dongPhu);
if (dps.length) a.append(section('tq_dp', 'Động phủ và linh điền (' + dps.length + ')', (b) => {
b.append(batTat('Tự thu khi đứng ở động phủ (lúc rảnh)', () => !!CFG.tuThu, (v2) => { CFG.tuThu = v2; }, 'Mặc định tắt. Bật thì mod tự bấm "Thu hết" của game khi bạn đứng ở động phủ, không có trận/sự kiện dở. Túi đầy thì game không thu.'));
for (const [slot, v] of dps) {
const dp = v.dongPhu; const crops = dp.linhDien || []; const ty = travelY(ctx, slot);
const ripe = crops.filter((c) => c.chinNam <= run.nam).length;
const kDp = 'dp_' + slot; const thu = !!OPEN[kDp + '_thu']; const c = card((thu ? '+ ' : '– ') + (v.tenMoi || placeName(ctx, slot)), (ty !== null ? diMat(ty) : '') + (dp.lastVisit ? ' · ghé lần cuối năm ' + Math.floor(dp.lastVisit) : '') + (ripe ? ' · ' + ripe + ' cây chín' : ''), ripe ? 'xanh' : null, goBtn(ctx, slot));
const tt0 = c.firstChild && c.firstChild.querySelector(':scope > div > div'); if (tt0) { tt0.style.cursor = 'pointer'; tt0.onclick = () => { OPEN[kDp + '_thu'] = !thu; lsSet('open', OPEN); act('thu gọn động phủ'); rebuildAll(); }; }
const lines = [];
for (const cr of crops) { const done = cr.chinNam <= run.nam; const l = el('div', 'display:flex;gap:6px;align-items:center;' + F(13)); const ic = icon(cr.item, 22); if (ic) l.append(ic);
l.append(el('span', 'flex:1;' + (done ? 'font-weight:700;color:' + MUC.xanh : 'color:var(--muc)'), itemName(ctx, cr.item) + (done ? ' · ĐÃ CHÍN' : ' · chín năm ' + Math.floor(cr.chinNam) + ' (còn ' + yrs(cr.chinNam - run.nam) + ')'))); lines.push(l); }
if (!crops.length) lines.push(el('div', S.sub, 'Linh điền trống.'));
if (ripe) { if (run.viTri === slot) lines.push(row(btn('🌾 Thu hết (' + ripe + ')', () => { const e = thuDien(ctxNow()); toast(e ? '⚠ ' + e : '🌾 Đã thu linh điền'); rebuildAll(); }, 'nut-nho'))); else lines.push(el('div', S.sub, '🌾 Có ' + ripe + ' cây chín · phải đứng ở động phủ mới thu được (luật game).')); }
if (crops.length) safe(() => { const dl = (dp.formations || []).some((id) => ctx.content.items.get(id)?.tran_phap?.kieu === 'duc_linh'); if (dl) return;
const all = [...ctx.content.items.values()].filter((it) => it.loai === 'tran_ban' && it.tran_phap?.kieu === 'duc_linh').sort((p, q) => (p.pham_cap || 0) - (q.pham_cap || 0));
const co = all.filter((it) => (nv.tuiDo?.[it.id] || 0) > 0); const pc = Math.max(0, ...crops.map((c) => ctx.content.items.get(c.item)?.pham_cap || 0));
const nen = co[0] || all.find((it) => (it.pham_cap || 0) >= pc) || all[0]; if (!nen) return;
lines.push(fold('dp_goiy_' + slot, '💡 Mau chín hơn', 'Chưa bày trận Dục linh', (gb) => { gb.append(el('div', S.txt, co.length ? '✓ Trong túi có ' + co.map((x) => x.ten).join(', ') + ': về động phủ, bày ở bảng Trận bàn của game. Sức trận theo phẩm cây (trận phẩm ≥ cây thì mạnh nhất).' : 'Trận Dục linh làm linh dược mau chín; sức theo phẩm cây. Hợp nhất lúc này: ' + nen.ten + ' (' + (PHAM[nen.pham_cap] || '') + ' phẩm, giá gốc ~' + num(nen.gia || 0) + ').'));
if (!co.length) { const wn = whereBuyNode(ctx, nen.id, 2); if (wn) gb.append(wn); } })); });
const fm = (dp.formations || []).map((id) => itemName(ctx, id)); if (fm.length) lines.push(el('div', S.sub, 'Trận bàn: ' + fm.join(', ')));
if (dp.truyenTong?.item) lines.push(el('div', S.sub, 'Truyền tống trận: ' + itemName(ctx, dp.truyenTong.item)));
const khoE = Object.entries(dp.kho || {}).filter(([, k]) => Number(k) > 0); const tong = khoE.reduce((x, [, y]) => x + Number(y), 0);
if (khoE.length) { const nhomK = new Map(); for (const [id, k] of khoE) { const lo = safe(() => loaiName(ctx.content.items.get(id)?.loai), '') || 'Khác'; if (!nhomK.has(lo)) nhomK.set(lo, []); nhomK.get(lo).push([id, Number(k)]); }
lines.push(fold('dp_kho_' + slot, '📦 Kho: ' + tong + ' món · ' + khoE.length + ' loại', [...nhomK.keys()].slice(0, 4).join(', '), (kb) => {
for (const [lo, arr] of nhomK) { kb.append(el('div', 'font-weight:700;margin-top:3px;' + F(12.5), lo + ' (' + arr.length + ')'));
for (const [id, k] of arr.sort((x, y) => (ctx.content.items.get(y[0])?.pham_cap || 0) - (ctx.content.items.get(x[0])?.pham_cap || 0))) { const r = el('div', 'display:flex;gap:6px;align-items:center;' + F(13)); const ic = icon(id, 22); if (ic) r.append(ic); r.append(el('span', 'flex:1;min-width:0', itemName(ctx, id) + ' ×' + k)); kb.append(r); } } })); }
else lines.push(el('div', S.sub, '📦 Kho trống.'));
const nc = safe(() => fn('progress/dong_phu', 'upgradeCost')(ctx.content, dp), null); if (nc && nc.cost) lines.push(el('div', S.sub, '⬆ Nâng động phủ: ' + num(nc.cost) + ' linh thạch' + (nc.realm ? ', cần ' + realmName(nc.realm, 0).replace(/ Sơ kỳ$/, '') : '') + (nc.add ? ', thêm ' + nc.add + ' chỗ' : '') + '. Làm ở động phủ.'));
if (!thu) c.append(...lines); c.setAttribute('data-tip', 'Linh điền chín thì về động phủ để thu. Trận bàn đặt trong động phủ giúp tu luyện hoặc bảo vệ; truyền tống trận cho phép dịch chuyển về đây.');
b.append(c);
}
}, true, 'Linh dược chín lúc nào, trận bàn, kho, không cần về tận nơi'));
const warn = buildShield(ctx).filter((x) => x.ten !== 'Sắp tới hẹn' && x.ten !== 'Món đang canh' && x.muc !== 'xanh');
if (warn.length) a.append(section('tq_khien', '⚠ Cần chú ý (' + warn.length + ')', (b) => { for (const x of warn) b.append(card(x.ten, x.text, x.muc, goBtn(ctx, x.slot))); }, true, 'Thọ, thương thế, kẻ thù ở gần'));
else { const ok = line('✓ Chưa có gì đáng lo: thọ đủ, không bị thương, không kẻ thù nào ở gần (≤ 1 năm đường).', null, MUC.xanh); ok.setAttribute('data-tip', 'Mod kiểm thọ, thương thế và vị trí thật của kẻ thù còn sống. Có chuyện là mục ⚠ Cần chú ý hiện lên ở đây.'); a.append(ok); }
if (FEED.length) a.append(section('tq_tin', 'Tin mới (' + FEED.length + ')', (b) => {
for (const f of FEED.slice(0, 20)) b.append(el('div', S.txt, '· ' + f.t + (f.nam ? ' (năm ' + Math.floor(f.nam) + ')' : '')));
}, true));
},
canh(a, ctx, again) {
const nam0 = ctx.run.nam;
const q = input('🔍 Tìm món (vd: hang ma kim) rồi bấm Canh', lsGet('cq', ''));
const sug = el('div', 'display:grid;grid-template-columns:minmax(0,1fr);gap:4px');
const drawSug = () => {
lsSet('cq', q.value); sug.replaceChildren(); const hits = findItems(ctx, q.value, 10).sort((x, y) => CFG.watch.includes(y.id) - CFG.watch.includes(x.id));
if (norm(q.value).length >= 2 && !hits.length) sug.append(el('div', S.sub, 'Không thấy món nào.'));
for (const it of hits) {
const on = CFG.watch.includes(it.id);
const c = card(it.ten, [PHAM[it.pham_cap], loaiName(it.loai)].filter(Boolean).join(' · ') + ' · chạm để xem nguồn', null,
btn(on ? '✓ Đang canh · bỏ' : '＋ Canh', () => { toggleWatch(it.id, it.ten); again(); }, on ? 'nut-phu' : 'nut-chinh'), icon(it.id, 30));
c.style.cursor = 'pointer';
c.onclick = () => { if (c._open) { c._open.remove(); c._open = null; return; } const d = el('div', 'display:grid;gap:3px;margin-top:4px'); if (it.mo_ta) d.append(el('div', S.sub, it.mo_ta));
const kinds = [...new Set((srcMap(ctx).get(it.id) || []).map((x) => SOURCE_LABEL[x.kind] || x.kind))]; d.append(el('div', S.txt, 'Nguồn: ' + (kinds.join(', ') || 'chưa rõ'))); c.append(d); c._open = d; };
sug.append(c);
}
};
let qt = null; q.oninput = () => { clearTimeout(qt); qt = setTimeout(() => safe(drawSug), 250); };
if (CFG.nhom !== 'tim') { a.append(q, sug); drawSug(); }
if (!CFG.watch.length) { a.append(el('div', S.sub, 'Chưa canh món nào · vào mục 🔍 Tìm, chạm ☆ ở món muốn canh. Mèo báo trước kỳ đấu giá ' + HORIZON + ' năm, báo khi quái / sự kiện mang món xuất hiện 🐾'), row(btn('🔍 Sang mục Tìm', () => { for (const l of [...LIVE]) safe(() => l.open && l.open('tim', 'tk')); }, 'nut-nho'))); return; }
a.append(el('div', S.h, 'Đang canh (' + CFG.watch.length + ')'));
const prog = el('div', S.sub);
const upd = () => { prog.textContent = AUC.busy ? 'Đang tính đấu giá… ' + AUC.done + '/' + AUC.total : AUC.total ? 'Đã tính ' + AUC.total + ' kỳ đấu giá (năm ' + Math.floor(AUC.at) + ').' : 'Chưa tính đấu giá.'; };
a.append(prog, row(btn('Tính lại đấu giá', () => { AUC.cache.clear(); scanAuctions(upd).then(() => { upd(); again(); }); }, 'nut-chinh')));
upd();
if (!AUC.busy && AUC.sig !== watchSig()) scanAuctions(upd).then(() => { if (AUC.sig === watchSig()) again(); });
if (!srcReady(ctx)) { a.append(el('div', S.sub, '⏳ Đang tra nguồn các món lần đầu (vài giây trên máy yếu)…')); srcWarm(again); }
const ah = auctionHits(ctx); const nh = nodeHits(ctx); const srcs = srcReady(ctx) || new Map(); let WI0 = null;
const soon = (id) => { if (nh.some((h) => h.id === id && h.chac)) return -1; const m = ah.filter((h) => h.id === id).map((h) => h.nam); return m.length ? Math.min(...m) : 1e9; };
const order = CFG.watch.map((id, i) => ({ id, i, s: soon(id) })).sort((x, y) => x.s - y.s || x.i - y.i);
const moiT = notiList().filter((x) => !x.seen && notiShow(x) && x.lv === 'do' && (x.loai === 'canh_co' || x.loai === 'canh_dg')).map((x) => x.t + ' ' + x.s + ' ' + x.k); const moi = { has: (id) => moiT.some((t) => t.includes(id) || t.includes(itemName(ctx, id))) };
const bar = row(btn('Thu gọn hết', () => { for (const id of CFG.watch) OPEN['cd_' + id] = false; lsSet('open', OPEN); again(); }, 'nut-nho'), btn('Mở hết', () => { for (const id of CFG.watch) OPEN['cd_' + id] = true; lsSet('open', OPEN); again(); }, 'nut-nho')); bar.style.justifyContent = 'flex-end'; a.append(bar);
for (const { id, s: sn } of order) {
const mine = ah.filter((h) => h.id === id); const nodesAll = nh.filter((h) => h.id === id); const nodes = nodesAll.filter((h) => h.chac); const hiem = nodesAll.filter((h) => !h.chac); const wbt = whereBuyText(ctx, id); if (!wbt && !SHOP.idx) buildShopIndex(ctx, again);
const d0 = sn < 0 ? -1 : sn - ctx.run.nam; const hot = sn < 0 || d0 <= REMIND; const mo = mine.find((h) => h.nam <= ctx.run.nam);
const tt = nodes.length ? 'Đang có' : mo ? 'Đang mở đấu giá' : mine.length ? 'còn ' + yrs(mine[0].nam - ctx.run.nam) + ' nữa' : wbt ? 'Đang bán' : AUC.busy ? 'Đang tính…' : 'Chưa thấy trong ' + HORIZON + ' năm tới';
const key = 'cd_' + id; const isOpen = () => (key in OPEN ? OPEN[key] : hot);
const c = el('div', S.card + ';padding:6px 8px;gap:4px' + (hot ? ';border-left:4px solid ' + MUC.do : d0 <= 3 && sn < 1e9 ? ';border-left:4px solid ' + MUC.vang : ''));
const h = el('div', 'display:flex;gap:7px;align-items:center;cursor:pointer;min-width:0'); const sign = el('span', 'flex:0 0 22px;height:22px;display:grid;place-items:center;border:1px solid var(--vien-muc);color:var(--chu-do,#7a1f1a);font-weight:700;background:rgba(255,255,255,.4);' + F(15));
h.append(sign); if (hot) { const bang = el('span', 'flex:0 0 26px;height:26px;border-radius:50%;background:#c0221a;color:#fff;display:grid;place-items:center;font:900 18px/1 Georgia,serif;box-shadow:0 0 0 2px #f4ecd8,0 0 7px rgba(192,34,26,.7)', '!'); if (moi.has(id)) bang.className = 'htt-lac'; h.append(bang); }
const ic = icon(id, 26); if (ic) h.append(ic);
h.append(el('span', 'flex:1;min-width:0;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;' + F(13.5), itemName(ctx, id)), el('span', 'flex:0 1 auto;text-align:right;' + F(12) + (hot ? ';font-weight:700;color:' + MUC.do : ';color:var(--muc-nhat)'), tt));
const body = el('div', 'display:grid;gap:3px');
const draw = () => { sign.textContent = isOpen() ? '–' : '+'; body.replaceChildren(); body.style.display = isOpen() ? 'grid' : 'none'; if (!isOpen()) return;
for (const x of nodes) { const ty = travelY(ctx, x.slot); body.append(line('● ' + x.why + ' ở ' + placeName(ctx, x.slot) + (x.het ? ' · ' + (conNua(x.het, ctx.run.nam, 'biến mất') || 'sắp biến mất') : '') + (ty !== null ? ' · ' + diMat(ty) : ''), goBtn(ctx, x.slot), MUC.do)); }
for (const x of hiem.slice(0, 3)) { const ty = travelY(ctx, x.slot); body.append(line('· ' + x.why + ' ở ' + placeName(ctx, x.slot) + (ty !== null ? ' · ' + diMat(ty) : '') + ' · rất ít khi ra, đừng đi riêng vì món này', null, 'var(--muc-nhat,#8a7a66)')); }
safe(() => { const w0 = (WI0 || (WI0 = watchIndex(ctx))).get(id); if (w0 && w0.chung && !w0.enemies.size && !w0.encs.size && !w0.enemiesHiem.size && !w0.encsHiem.size && !nodes.length) body.append(el('div', S.sub, '⚠️ Món này chủ yếu rơi rất hiếm từ bảng rơi chung của nhiều loại quái (cả trăm loại), không có chỗ cố định. Đừng đi riêng để săn; gặp thì đánh, hoặc chờ tiệm / đấu giá.')); });
for (const x of mine.slice(0, 6)) { const ty = travelY(ctx, x.slot); body.append(line('● ' + (x.kind === 'dai_hoi' ? 'Đại hội đấu giá' : 'Đấu giá') + ' ở ' + placeName(ctx, x.slot) + ': ' + (x.nam <= ctx.run.nam ? 'đang mở, còn ' + yrs(x.nam + 1 - ctx.run.nam) + ' nữa đóng' : conNua(x.nam, ctx.run.nam, 'mở')) + (ty !== null ? ' · ' + diMat(ty) : ''), goBtn(ctx, x.slot), x.nam - ctx.run.nam <= REMIND ? MUC.do : null)); }
if (wbt) { const wn = whereBuyNode(ctx, id, 3); if (wn) { wn.setAttribute('data-tip', 'Kệ hàng hiện tại của các tiệm ở nơi bạn đã khám phá, đọc bằng đúng hàm của game. Gần nhất lên đầu, bấm 📍 Đi tới. Tiệm làm mới kệ theo kỳ.\n' + GRADE_RULE(ctx.content.items.get(id))); body.append(wn); } }
if (!mine.length && !nodes.length && !wbt) body.append(el('div', S.sub, AUC.busy ? 'Đang tính…' : 'Chưa thấy đấu giá nào có món này trong ' + HORIZON + ' năm tới. Nguồn khác: ' + ([...new Set((srcs.get(id) || []).map((x) => SOURCE_LABEL[x.kind] || x.kind))].join(', ') || 'không rõ') + '.'));
safe(() => noiSan(ctx, id, body, srcs));
const it0 = ctx.content.items.get(id); if (it0 && it0.gia) body.append(el('div', S.sub, '💰 Giá gốc ~' + num(it0.gia) + ' linh thạch (đấu giá thường cao hơn) · đang có ' + num(ctx.run.nhanVat.linhThach || 0) + (Number(ctx.run.nhanVat.linhThach || 0) < it0.gia ? ' · chưa đủ tiền' : '')));
if (mo && mine.length > 1) { const ke = mine.find((h) => h.nam > ctx.run.nam); if (ke) body.append(el('div', S.sub, 'Lỡ phiên này thì phiên kế: ' + placeName(ctx, ke.slot) + ', còn ' + yrs(ke.nam - ctx.run.nam) + ' nữa (năm ' + Math.floor(ke.nam) + ').')); }
const r2 = row(btn('Bỏ canh', () => { toggleWatch(id, itemName(ctx, id)); again(); }, 'nut-nho')); r2.style.justifyContent = 'flex-end'; body.append(r2); };
h.onclick = (e) => { if (e.target.closest && e.target.closest('.htt-ic')) return; OPEN[key] = !isOpen(); lsSet('open', OPEN); draw(); };
c.append(h, body); draw(); a.append(c);
}
{ const nvS = ctx.run.nhanVat; const ke = nvS.canhGioi + 1; const goi = [];
for (const [id, it] of ctx.content.items) { const dp = it.dot_pha; if (!dp || CFG.watch.includes(id) || (nvS.tuiDo?.[id] || 0) > 0) continue;
const hop = dp.canh_gioi === ke || (dp.pham && (dp.canh_gioi_toi_da ?? 99) >= ke && (it.canh_gioi ?? 0) <= nvS.canhGioi); if (hop) goi.push(it); }
if (goi.length) a.append(fold('cd_goi', '💡 Gợi ý nên canh (' + goi.length + ')', 'Món giúp đột phá lên ' + (realmName(ke, 0) || '').replace(/ Sơ kỳ$/, '') + ' mà bạn chưa có', (b) => {
for (const it of goi.slice(0, 12)) { const dp = it.dot_pha; b.append(card(it.ten, (dp.ti_le ? '+' + Math.round(dp.ti_le * 100) + '% tỉ lệ đột phá' : '') + (dp.pham ? 'phẩm chất cảnh giới +' + dp.pham : '') + (dp.tam_ma ? ' · tâm ma ' + dp.tam_ma : '') + (it.gia ? ' · giá gốc ~' + num(it.gia) : ''), null, btn('＋ Canh', () => { toggleWatch(it.id, it.ten); again(); }, 'nut-chinh'), icon(it.id, 28))); } })); }
a.append(el('div', S.sub + ';font-style:italic', 'Cách ghi thời gian: "còn X năm Y tháng nữa" · dưới 1 năm ghi theo tháng · luôn kèm năm cụ thể trong ngoặc.'));
a.append(el('div', S.sub, 'Đấu giá là dự kiến theo cách game tạo danh mục; thế giới đổi lớn (chiến tranh, nơi bị diệt) có thể lệch.'));
},
dibao(a, ctx, again) {
safe(() => nhacDau(a, ctx, 'db'));
if (!(RELIC_SRC && RELIC_CONTENT === ctx.content)) { a.append(card('⏳ Đang dò dị bảo…', 'Lần đầu mở cần đọc dữ liệu game, chờ chút xíu.', 'lam')); setTimeout(() => { safe(() => relicSources(ctx)); safe(() => again && again()); }, 40); return; }
const rows = buildRelics(ctx); const nam = ctx.run.nam; const nv = ctx.run.nhanVat;
const nHave = rows.filter((r) => r.have || r.held).length; const nPast = rows.filter((r) => r.past).length;
const ST_COLOR = { dang_mo: 'xanh', cho_san: 'xanh', chac: 'xanh', dem: 'vang', hoi: 'vang', chua_ghe: null, khoa: 'vang' };
const ICO = { dang_mo: '🟢', cho_san: '🟢', chac: '🟢', dem: '⏳', hoi: '⏳', chua_ghe: '⚪', khoa: '🔒' };
safe(() => { // 4.3: điều kiện chung + nơi sắp có (≤ 3 năm)
const gates = {}; for (const es of relicSources(ctx).values()) { const gs = es.map((x) => (Array.isArray(x.tags?.canh_gioi) ? x.tags.canh_gioi[0] : 0)); const g = Math.min(...gs); if (g > 0) gates[g] = (gates[g] || 0) + 1; }
const dk = Object.keys(gates).sort((p, q) => p - q).map((g) => realmName(+g, 0).replace(/ Sơ kỳ$/, '') + ' (' + gates[g] + ' món)').join(' · ');
const sap = []; for (const r of rows) if (!(r.have || r.held)) for (const p of r.places) if (p.when !== null && p.when !== undefined && p.when - nam <= 3 && p.st !== 'khoa') sap.push({ r, p });
sap.sort((x, y) => x.p.when - y.p.when);
a.append(card('📜 Điều kiện dị bảo', (dk ? 'Cảnh giới tối thiểu: ' + dk + '\n' : '') + 'Mỗi nơi chờ đủ ' + (Number(C('balance/encounter').RELIC_WAIT_GUARANTEE) || 300) + ' năm kể từ lần đầu ghé là chắc xuất hiện.' + (sap.length ? '\nSắp có: ' + sap.slice(0, 4).map((x) => x.r.ten + ' · ' + placeName(ctx, x.p.slot) + ' (' + (x.p.when <= nam ? 'ghé là chắc có' : 'còn ' + yrs(x.p.when - nam)) + ')').join('; ') : ''))); });
const OK = (p) => ['dang_mo', 'cho_san', 'chac'].includes(p.st);
const loc = el('select', 'padding:6px;' + F(13));
for (const [v, l] of [['tat', 'Tất cả (' + rows.length + ')'], ['xanh', '🟢 Đủ điều kiện'], ['chua', 'Chưa có kiếp này (' + (rows.length - nHave) + ')'], ['co', 'Đã có (' + nHave + ')']]) { const o = el('option', null, l); o.value = v; loc.append(o); }
loc.value = lsGet('dbloc2', 'tat');
const list = el('div', 'display:grid;grid-template-columns:minmax(0,1fr);gap:5px');
const draw = () => {
lsSet('dbloc2', loc.value); list.replaceChildren();
const pick = rows.filter((r) => loc.value === 'tat' || (loc.value === 'co' ? (r.have || r.held) : loc.value === 'chua' ? !(r.have || r.held) : !(r.have || r.held) && r.places.some(OK)));
if (!pick.length) list.append(el('div', S.sub, 'Không có.'));
for (const r of pick) {
const owned = r.have || r.held;
const tags = [owned ? '(đã có)' : '', r.past && !owned ? '(có ở kiếp trước)' : '', r.carry ? '(mang qua kiếp)' : ''].filter(Boolean).join(' ');
const okP = r.places.filter(OK); const soon = r.places.filter((p) => p.when).sort((x, y) => x.when - y.when)[0];
const sum = owned ? '✓ ' + (r.held ? 'Đang giữ' : 'Đã lấy kiếp này') : okP.length ? '🟢 Đủ điều kiện ở ' + okP.length + ' nơi'
: soon ? '⏳ ' + (soon.when > nam ? 'Còn ' + yrs(soon.when - nam) + ' nữa chắc chắn có (năm ' + Math.floor(soon.when) + ')' : 'Đủ năm chờ từ năm ' + Math.floor(soon.when))
: r.places.length ? ICO[r.places[0].st] + ' ' + r.places[0].text.split(/[:;(]/)[0] : 'Rơi từ boss / ngẫu nhiên';
const sec = section('db_' + r.id, r.ten + (tags ? ' ' + tags : ''), (b) => {
b.append(el('div', S.sub, [PHAM[r.it.pham_cap], loaiName(r.it.loai), r.it.canh_gioi !== undefined ? 'dùng từ ' + realmName(r.it.canh_gioi, 0).replace(/ Sơ kỳ$/, '') : '', r.theoKiep ? 'theo được qua kiếp' : ''].filter(Boolean).join(' · ')));
if (r.it.mo_ta) b.append(el('div', S.txt, r.it.mo_ta));
if (r.goi_y) b.append(el('div', S.sub, 'Gợi ý: ' + r.goi_y));
if (owned) b.append(el('div', S.sub, 'Đã lấy dị bảo này thì game không cho gặp lại nơi / boss của nó trong kiếp này.'));
for (const p of r.places) {
const show = p.known || (CFG.heLo && p.st !== 'khoa');  const up = p.st === 'dang_mo' || p.st === 'cho_san';
const khoa = CFG.heLo && p.st === 'khoa'; const show2 = show || khoa;
const c = el('div', S.card + ';border-left:4px solid ' + (up ? MUC.xanh : '#9a948a'));
const head = el('div', 'display:flex;gap:6px;align-items:flex-start'); const body = el('div', 'flex:1 1 auto;min-width:0;display:grid;gap:2px');
body.append(el('div', F(13) + ';font-weight:700;color:' + (up ? MUC.xanh : '#7d776d'), (up ? '● ĐÃ XUẤT HIỆN · ' : '○ Chưa xuất hiện · ') + (show2 ? placeName(ctx, p.slot) : 'Nơi chưa khám phá')),
el('div', S.txt, (khoa ? '🔒 ' : '') + (p.encTen ? p.encTen + ': ' : '') + p.text));
head.append(body);
const ty = travelY(ctx, p.slot); if (ty !== null && ty !== undefined) body.append(el('div', S.sub, diMat(ty)));
const g = goBtn(ctx, p.slot); if (g) head.append(g); else head.append(el('span', S.sub + ';flex:0 0 auto', 'chưa mở đường'));
c.append(head); b.append(c);
}
if (!r.places.length) {
const bosses = []; if (!srcReady(ctx)) srcWarm(again); for (const x of (srcReady(ctx) || new Map()).get(r.id) || []) for (const id of String(x.from || '').match(/enemy\.[a-z0-9_]+/g) || []) { const en = ctx.content.enemies.get(id); if (en && !bosses.some((y) => y.id === id)) bosses.push(en); }
if (bosses.length) for (const en of bosses.slice(0, 6)) b.append(card('Boss: ' + en.ten, realmName(en.canh_gioi || 0, en.tieu_canh_gioi || 0) + ((en.canh_gioi || 0) <= nv.canhGioi ? ' · bạn đã đủ cảnh giới' : ' · cảnh giới cao hơn bạn'), (en.canh_gioi || 0) <= nv.canhGioi ? 'xanh' : 'vang'));
else b.append(el('div', S.txt, 'Không có nơi cố định: ra ngẫu nhiên qua sự kiện dị bảo (xem cuối danh sách).'));
}
}, false, sum, icon(r.id, 30));
if (!owned && okP.length) sec.style.borderLeft = '4px solid ' + MUC.xanh;
list.append(sec);
}
};
loc.onchange = () => safe(draw);
a.append(el('div', S.sub, nHave + '/' + rows.length + ' dị bảo có trong kiếp này · ' + nPast + ' từng có qua các kiếp.'), loc, list);
a.append(section('db_rnd', 'Sự kiện dị bảo ngẫu nhiên', (b) => {
for (const x of randomRelicEvents(ctx)) { const ok = !x.node && x.cd <= 0 && (!Array.isArray(x.gate) || (nv.canhGioi >= x.gate[0] && nv.canhGioi <= x.gate[1]));
b.append(card(x.e.ten, 'Nơi: ' + (x.noi || '?') + (x.dh ? ' · địa hình ' + x.dh : '') + (Array.isArray(x.gate) ? ' · ' + realmName(x.gate[0], 0).replace(/ Sơ kỳ$/, '') + ' → ' + realmName(x.gate[1], 0).replace(/ Sơ kỳ$/, '') : '') + (x.node ? ' · ĐANG MỞ' : x.cd > 0 ? ' · hồi còn ' + yrs(x.cd) : ok ? ' · đủ điều kiện' : ' · chưa đủ cảnh giới'), x.node || ok ? 'xanh' : null, x.node ? goBtn(ctx, x.node.slot) : null)); }
}, false, 'Không có nơi cố định, ra theo địa hình và cảnh giới'));
draw();
},
nm(a, ctx, again) {
const groups = buildPeople(ctx); const nv = ctx.run.nhanVat; const nam = ctx.run.nam;
const NEAR = ['dao_lu', 'con', 'chau', 'tri_ky', 'ket_nghia', 'bang_huu', 'su_phu', 'de_tu'];
const VIEN = { dao_lu: '#c2557a', con: '#3d8a4a', chau: '#3d8a4a', tri_ky: '#3a6ea5', ket_nghia: '#3a6ea5', bang_huu: '#3a6ea5', su_phu: '#a77a2b', de_tu: '#a77a2b', quen_biet: '#9b9384' };
const all = [...groups.values()].flat();
groups.set('_than', all.filter((p) => NEAR.includes(p.n.danhPhan))); groups.set('_thu', all.filter((p) => BAD.has(p.n.danhPhan))); groups.set('_all', all);
const loc = fn('character/npc_place', 'npcLocation'); const ap = C('character/appearance');
const PRI = Object.fromEntries(DANH_PHAN.map((d, i) => [d[0], i]));
const face = (id, n) => safe(() => { const age = Math.floor((n.song === false ? (n.namMat ?? nam) : nam) - n.namSinh); const key = ap.npcFaceKey ? ap.npcFaceKey(id, n) : (n.faceKey ?? id);
return TT.assets.npcFace(key, n.gioiTinh, ap.npcFaceAge ? ap.npcFaceAge(n, age) : age, n.danhPhan, ap.npcFaceGroup ? ap.npcFaceGroup(n, age) : n.faceGroup); }, null);
const pic = (id, n, dead) => { const w = el('span', 'flex:0 0 52px;width:52px;height:52px;border-radius:6px;overflow:hidden;border:1px solid var(--vien-muc);background:var(--nen-hud);display:grid;place-items:center;font-weight:700;color:var(--chu-do,#7a1f1a);' + F(20), String(n.ten || '?').trim().split(/\s+/).pop().charAt(0).toUpperCase());
const u = face(id, n); if (u) { const im = el('img', 'width:100%;height:100%;object-fit:cover;object-position:top' + (dead ? ';filter:grayscale(1);opacity:.6' : '')); im.alt = ''; im.decoding = 'async'; im.loading = 'lazy'; im.draggable = false;
im.onload = () => { for (const k of [...w.childNodes]) if (k !== im) k.remove(); }; im.onerror = () => im.remove(); im.src = u; w.append(im); } return w; };
const drawGroup = (gk, list, q) => {
list.replaceChildren(); const nq = norm(q.value);
let arr = (groups.get(gk) || []).filter((p) => !nq || khopTen(p.n.ten, nq));
const info = arr.map((p) => { const dead = p.n.song === false; const real = CFG.dinhVi && !dead && loc ? safe(() => loc(ctx, p.n), null) : null; const ri = relInfo(p.id);
const slot = real || ri?.place?.slot || null; const ty = slot && !dead ? travelY(ctx, slot) : null; return { ...p, dead, real, ri, slot, ty }; });
info.sort((x, y) => (x.dead - y.dead) || ((PRI[x.n.danhPhan] ?? 99) - (PRI[y.n.danhPhan] ?? 99)) || ((x.ty ?? 1e9) - (y.ty ?? 1e9)));
const GH = list._n || LIMIT; for (const p of info.slice(0, GH)) { const n = p.n;
const lab = (DANH_PHAN.find((d) => d[0] === n.danhPhan) || [0, n.danhPhan])[1]; const bad = BAD.has(n.danhPhan);
const cl = fn('kernel/realms', 'chienLuc'); const ratio = cl ? safe(() => cl(n.canhGioi || 0, n.tieuCanhGioi || 0) / cl(nv.canhGioi, nv.tieuCanhGioi), 1) : null;
const diff = ratio !== null ? (ratio >= (cl(1, 0) / cl(0, 0)) ? 1 : ratio > 1.05 ? 0.5 : ratio >= 0.95 ? 0 : -1) : (n.canhGioi || 0) - nv.canhGioi; const muc = p.dead ? null : bad ? (diff >= 1 ? 'tim' : diff >= 0 ? 'do' : 'vang') : 'xanh';
const age = Math.floor((p.dead ? (n.namMat ?? nam) : nam) - n.namSinh);
const kil = p.dead && n.killedBy ? (n.killedBy === 'nguoi_choi' ? 'bạn' : ctx.run.npc?.[n.killedBy]?.ten) : null;
const where = p.dead ? 'Đã mất' + (n.namMat ? ' năm ' + Math.floor(n.namMat) : '') + (kil ? ' · bị ' + kil + ' giết' : '') : p.slot ? (p.ty === 0 ? '📍 Ở ngay chỗ bạn' : '📍 ' + placeName(ctx, p.slot) + (p.ty !== null ? ' · cách ' + yrs(p.ty) : '')) : 'Không rõ ở đâu';
const hcT = !p.dead && !bad ? '\nHảo cảm ' + Math.round(n.haoCam || 0) + (NEAR.includes(n.danhPhan) ? (() => { const gc = safe(() => G().giftChoices && G().giftChoices(p.id), null); const gl = Array.isArray(gc) ? gc.map((x) => (typeof x === 'string' ? itemName(ctx, x) : x && (x.ten || (x.id && itemName(ctx, x.id))))).filter(Boolean).slice(0, 3) : []; return gl.length ? ' · quà hợp: ' + gl.join(', ') : ''; })() : '') : '';
const txt = realmName(n.canhGioi, n.tieuCanhGioi) + (diff >= 1 ? ' (mạnh hơn bạn rất nhiều)' : diff > 0 ? ' (mạnh hơn bạn)' : diff < 0 ? ' (yếu hơn bạn)' : ' (ngang bạn)') + ' · ' + age + ' tuổi\n' + where + (p.dead || !bad ? '' : ' · hảo cảm ' + Math.round(n.haoCam || 0));
const tip = lab + ' ' + n.ten + '.\nGame ghi: ' + (p.ri?.lastSeen || 'chưa rõ') + (p.real ? '\nVị trí hiện tại lấy thẳng từ dữ liệu game đang chạy (tắt ở Cài đặt nếu muốn giữ bí ẩn).' : '') + (bad ? '\nMàu tính theo chiến lực của game (cả đại lẫn tiểu cảnh giới): 🟣 mạnh hơn bạn cỡ một đại cảnh giới trở lên, 🔴 ngang hoặc mạnh hơn chút, 🟡 yếu hơn. Tránh hoặc chuẩn bị kỹ.' : '');
const c = card(n.ten + (gk.startsWith('_') ? ' · ' + lab : ''), txt + hcT, bad ? muc : null, p.dead ? (() => { const kn = n.killedBy && n.killedBy !== 'nguoi_choi' && ctx.run.npc?.[n.killedBy]; if (!kn || kn.song === false) return null; const ks = (CFG.dinhVi && loc ? safe(() => loc(ctx, kn), null) : null) || relInfo(n.killedBy)?.place?.slot; return ks ? goBtn(ctx, ks) : null; })() : goBtn(ctx, p.slot), pic(p.id, n, p.dead), tip);
if (!bad && VIEN[n.danhPhan]) { c.style.border = '1.5px solid ' + VIEN[n.danhPhan]; c.style.borderLeftWidth = '5px'; if (p.dead) c.style.opacity = '.7'; }
const t0 = c.firstChild && c.firstChild.querySelector(':scope > div > div'); if (t0) t0.style.fontSize = 'calc(14.5px * var(--co-chu,1))';
list.append(c); }
if (!info.length) list.append(el('div', S.sub, nq ? 'Không thấy ai tên như vậy.' : 'Chưa có ai trong nhóm này.'));
if (info.length > GH) list.append(btn('Xem thêm ' + Math.min(LIMIT, info.length - GH) + ' người (còn ' + (info.length - GH) + ')', () => { list._n = GH + LIMIT; drawGroup(gk, list, q); }, 'nut-phu'));
};
{ const FA = C('character/family'); const dl = all.filter((p) => p.n.danhPhan === 'dao_lu' && p.n.song !== false); const con = all.filter((p) => (p.n.danhPhan === 'con' || p.n.danhPhan === 'chau'));
if (dl.length && FA.conceiveChance) a.append(section('nm_gd', '👪 Gia đình ' + con.filter((p) => p.n.song !== false).length, (g) => {
for (const p of dl) { const ch = safe(() => FA.conceiveChance(ctx, p.n), null); const blk = safe(() => FA.conceiveBlock(ctx, p.id), null);
const ke = safe(() => FA.conceiveChance({ ...ctx, run: { ...ctx.run, nhanVat: { ...nv, canhGioi: Math.max(nv.canhGioi, p.n.canhGioi || 0) + 1 } } }, { ...p.n, canhGioi: Math.max(nv.canhGioi, p.n.canhGioi || 0) + 1 }), null);
g.append(el('div', S.txt, '· ' + p.n.ten + ': cầu tự ' + (typeof ch === 'number' ? Math.round(ch * 100) + '%/lần' : '?') + (blk ? ' · chưa được: ' + blk : ' · làm được ngay ở đây') + (typeof ke === 'number' && typeof ch === 'number' && ke < ch ? ' · lên cảnh giới kế chỉ còn ' + Math.round(ke * 100) + '%' : ''))); }
g.append(el('div', S.sub, (con.length ? '' : 'Chưa có con. ') + 'Cảnh giới càng cao càng khó có con (đúng luật game), muốn giữ dòng dõi thì nên cầu tự sớm. Cầu tự ở bảng Nhân mạch của game, khi đứng cùng chỗ với đạo lữ.')); }, false)); }
const order = [['_than', 'Thân cận'], ['_thu', 'Kẻ địch']].concat(DANH_PHAN.filter(([k]) => groups.has(k)), [...groups.keys()].filter((k) => !k.startsWith('_') && !DANH_PHAN.some((d) => d[0] === k)).map((k) => [k, k]), [['_all', 'Tất cả']]);
for (const [gk, lab] of order) { const n0 = (groups.get(gk) || []).length; if (!n0) continue;
a.append(section('nm_' + gk, lab + ' ' + n0, (b) => { const q = input('🔍 Tìm theo tên…', ''); const list = el('div', 'display:grid;grid-template-columns:minmax(0,1fr);gap:5px'); list.className = 'htt-list2'; let qt = null;
q.oninput = () => { clearTimeout(qt); qt = setTimeout(() => safe(() => drawGroup(gk, list, q)), 250); }; if (n0 > 8) b.append(q); b.append(list); drawGroup(gk, list, q); }, false)); }
if (!all.length) a.append(el('div', S.sub, 'Chưa quen ai. Gặp gỡ, kết giao trên đường tu sẽ hiện ở đây.'));
},
bk(a, ctx, again) {
if (!CFG.dungLT) { CFG.dungLT = true; saveCfg(); }
const run = ctx.run; const nv = run.nhanVat;
const realm = safe(() => fn('kernel/realms', 'canhGioi')(nv.canhGioi), null) || {};
const next = safe(() => fn('kernel/realms', 'canhGioi')(nv.canhGioi + 1), null);
const max = safe(() => fn('character/character', 'thoNguyenToiDa')(nv), null); const con = max ? max - nv.tuoi : null;
const dp = safe(() => TT.game.chuanBiDotPha({ dan: [], thieuDot: 0 }), null);
const eff = (k) => safe(() => fn('character/stats', 'effectiveStat')(nv, k, ctx.content), nv.chiSo?.[k]);
goalBlock(a, ctx, dp, next, max);
const tips = [];
const lt = nv.linhThach || 0;
if (lt < 500) tips.push(['vang', 'Linh thạch ít: ' + num(lt), 'Kiếm thêm: bán đồ dư ở phường thị, nhận việc treo thưởng vừa sức, nhận bổng lộc tông môn. Giữ lại một phần cho bế quan và đan đột phá.']);
if (!run.tongMon && nv.canhGioi >= 1) tips.push(['vang', 'Chưa vào tông môn', 'Vào tông môn để có bổng lộc, chỗ tu luyện và người chỉ dạy. Xem thẻ Lịch → Tông môn để biết nơi đang nhận đệ tử.']);
if (tips.length) { a.append(el('div', S.h, 'Việc khác nên làm')); for (const [m, t, x] of tips) a.append(card(t, x, m)); }
else a.append(line('✓ Linh thạch đủ dùng' + (run.tongMon ? ', đã có tông môn' : '') + '.', null, MUC.xanh));
const LC = [...(ctx.content.linhCan?.values?.() || [])].sort((x, y) => (y.toc_do || 0) - (x.toc_do || 0));
const GUIDE = [
['Mở kiếp mới', ['Xem ngay Linh căn và Thể chất ở Tổng quan. Tốc độ tu luyện theo linh căn (số của game): ' + LC.map((x) => x.ten.replace(' linh căn', '') + ' ×' + x.toc_do).join(', ') + '.',
'Kiếp đầu mà linh căn dưới ×1,0 thì nên làm lại kiếp.', 'Phàm nhân: tránh đánh nhau, nhịn là chính. Mua tâm pháp rẻ nhất và đôi giày đi nhanh.']],
['Tu luyện, bế quan', ['Bế quan ở nơi linh khí đậm (bật lớp Linh khí: Thêm → Bản đồ).', 'Mỗi năm bế quan tốn 1 năm Lịch luyện. Hết Lịch luyện thì tu vi tăng rất chậm, chỉ phí thọ: ra ngoài đi lịch luyện.',
'Bị quấy nhiều khi bế quan: đổi chỗ hoặc mở động phủ ở nơi yên tĩnh.']],
['Đột phá, bình cảnh, tâm ma', ['Nút Đột phá sáng khi đầy tu vi và đang ở Đại viên mãn.', 'Thanh Bình cảnh / Tích lũy hiện ra thì cần đan (Xung Quan Đan, Phá Chướng Đan) hoặc cơ duyên bên ngoài.',
'Dùng đúng đan đột phá (Trúc Cơ Đan cho Trúc Cơ…), dọn tâm ma để tăng tỉ lệ. Lên đại cảnh giới được cộng nhiều thọ.']],
['Kiếm linh thạch', ['Làm nhiệm vụ, săn thú ở vùng viền xanh rồi bán nguyên liệu, hái dược (không hái linh điền của tông môn).',
'Đặt hàng ở tiệm rồi quay lại sau 2–3 năm. Từ Trúc Cơ: gom linh thạch mua công pháp, pháp khí, dự đấu giá ở thành lớn (canh trước ở nhóm Tìm).']],
['Tông môn', ['Từ Luyện Khí có thể vào tông môn: xem công pháp chính của tông có hợp linh căn không, không thì làm tán tu.', 'Tạp linh căn thường bị từ chối.']],
['Kinh mạch', ['Món đặt trên ô cùng màu được tăng, khác màu bị giảm.', 'Công pháp chạm đan điền thì thông và dẫn tiếp; pháp khí thông nhưng không dẫn tiếp (ngõ cụt).',
'Ô khiếu huyệt chấm vàng: món phủ lên được ×2; mỗi khiếu huyệt thêm +0,25.', 'Món mới đặt chỉ khoảng 50% sức, lên dần tới 100% theo thời gian.']],
['Chiến đấu', ['Màu trận: xanh có lợi, vàng ngang sức, đỏ / tím nên chạy.', 'Bị thương nặng mà thua thì có thể mất mạng: luôn mang đan trị thương, dùng ngay khi bị thương.',
'Tâm pháp hồi linh lực mỗi lượt, chiêu thì tốn: tốn nhiều hơn hồi thì đánh lâu sẽ cạn.', 'Trận quan trọng hoặc ngang sức thì tự đánh tay.']],
['Đi đường', ['Thời gian đi phụ thuộc quãng đường và đồ đi lại; đi nhanh thì ít bị chặn đường.', 'Xem màu viền vùng trước khi đi: đỏ, tím là nguy hiểm.']],
['Luân hồi', ['Hết thọ thì luân hồi; thành tựu đổi thành điểm ở Vong Xuyên.', 'Thứ đã "khắc vào chân linh" giữ qua mọi kiếp.']],
];
a.append(section('bk_cn', 'Cẩm nang', (bb) => { for (const [t, lines] of GUIDE) bb.append(section('bk_g_' + norm(t).replace(/\W+/g, '_'), t, (b) => { for (const l of lines) b.append(el('div', S.txt, '· ' + l)); }, false));
bb.append(el('div', S.sub, 'Tóm từ Cẩm nang tân thủ 0.3.1 của cộng đồng (mẹo chơi) và số liệu đọc từ game.')); }, false));
},
gt(a, ctx, again) {
const pick = (label, key, opts, tip, after) => hang(label, tip, chonNut(opts, (v) => String(CFG[key]) === String(v), (v) => { CFG[key] = v; saveCfg(); act('đổi ' + key); if (after) safe(after); }));
const tg = (label, get, set, tip, after) => batTat(label, get, set, tip, after || (() => cdChay('map', redrawMap)));
const tip4 = (lam, bat, tat, md) => lam + ' Bật: ' + bat + ' Tắt: ' + tat + ' Mặc định: ' + md + '.';
const theThe = (mau, tieu, mo, nut) => { const c = el('div', 'margin:4px 0 8px;padding:8px 10px;border:2px solid ' + mau + ';border-left-width:6px;border-radius:8px;background:var(--giay,#f3ead6);display:grid;gap:3px');
const top = el('div', 'display:flex;align-items:center;justify-content:space-between;gap:8px'); top.append(el('div', 'font-weight:700;color:' + mau + ';' + F(14), tieu)); if (nut) { nut.style.minHeight = '36px'; top.append(nut); }
c.append(top, el('div', S.sub, mo)); return c; };
const theCheDo = () => { const tt = CFG.cheDo === 'tt';
const b = btn(tt ? 'Về Tân thủ' : 'Chuyển', () => { CFG.cheDo = tt ? 'tan' : 'tt'; if (tt) CFG.giuTanThu = true; saveCfg(); act('chế độ ' + CFG.cheDo); safe(rebuildAll); }, tt ? 'nut-phu' : 'nut-chinh');
return theThe('#3b6e3f', tt ? '🎯 Chế độ: Thành thạo' : '🌱 Chế độ: Tân thủ', tt ? 'Đang ẩn bớt chỉ dẫn cho gọn. Đổi lại lúc nào cũng được.' : 'Đang hiện Cẩm nang và chỉ dẫn từng bước. Quen game rồi thì chuyển Thành thạo cho gọn.', b); };
const theHeLo = () => { const cg = safe(() => ctx.run.nhanVat.canhGioi, 0) || 0; const tenNA = safe(() => realmName(CG_NA, 0).replace(/ Sơ kỳ$/, ''), 'Nguyên Anh');
if (cg < CG_NA && !CFG.heLo) return theThe('#7d6e55', '🔒 Hé lộ · mở khi lên ' + tenNA, 'Hiện cả thứ game đang giấu: dị bảo, bí cảnh, sự kiện, chỗ người quen. Phần lớn dị bảo cần ' + tenNA + '.', null);
const b = btn(CFG.heLo ? 'Tắt' : 'Bật', async () => { if (!CFG.heLo && !(await hoiChac('Bật Hé lộ?', 'Sẽ thấy cả thứ game đang giấu trong kiếp này. Sang kiếp mới tự tắt.'))) return;
datHeLo(!CFG.heLo); act('hé lộ ' + CFG.heLo); again(); }, CFG.heLo ? 'nut-phu' : 'nut-chinh');
const c = theThe('#6a3d8a', '🔮 Hé lộ: ' + (CFG.heLo ? 'Bật' : 'Tắt'), CFG.heLo ? 'Đang hiện cả thứ game giấu. Chỉ kiếp này, sang kiếp mới tự tắt.' : 'Chỉ hiện những gì nhân vật đã biết. Bật để thấy dị bảo, bí cảnh, sự kiện game giấu (chỉ kiếp này).', b);
c.id = 'htt-the-helo'; if (CFG.nhayHeLo) { CFG.nhayHeLo = 0; setTimeout(() => safe(() => { c.scrollIntoView({ block: 'center', behavior: 'smooth' }); c.style.animation = 'htt-rung 0.6s 3'; c.style.boxShadow = '0 0 0 3px #b894d8'; }), 250); } return c; };
a.append(section('gt_tour', '🐾 Bắt đầu nhanh', (b) => {
const B = [['Nút mèo', 'Chạm để mở / đóng mod. Có dấu ! là có việc cần làm: chạm là tới đúng chỗ. Kéo nút để dời. Máy tính: phím ' + (CFG.phim || 'F').toUpperCase() + '.'],
['5 nhóm', 'Tu luyện · Tự động · Tìm đồ · Hồng Trần · Thêm. Chạm đúp thanh tiêu đề để đưa khung về giữa. Chạm nhóm, rồi chạm mục ở hàng trên. Thêm → Hướng dẫn → Mod có gì: danh sách chức năng, chạm là tới.'],
['Lộ trình', 'Tu luyện → Lộ trình: việc nên làm tiếp, có lý do và nút đi luôn.']];
const i = Math.min(CFG.tour || 0, 2); b.append(el('div', 'font-weight:700;' + F(13), 'Bước ' + (i + 1) + '/3 · ' + B[i][0]), el('div', S.txt, B[i][1]));
b.append(row(i > 0 ? btn('← Trước', () => { CFG.tour = i - 1; saveCfg(); again(); }, 'nut-phu') : null,
i < 2 ? btn('Tiếp →', () => { CFG.tour = i + 1; saveCfg(); again(); }, 'nut-chinh') : btn('Xong ✓', () => { CFG.tour = 3; OPEN.gt_tour = false; lsSet('open', OPEN); saveCfg(); again(); }, 'nut-chinh')));
}, (CFG.tour || 0) < 3));
a.append(section('gt_codi', '🧭 Mod có gì', (b) => {
b.append(el('div', S.sub, 'Mỗi chức năng một dòng. Chạm Đi tới là tới đúng chỗ.'));
const CO = [['tl', 'mt', 'Việc nên làm tiếp, có lý do'], ['tl', 'nv', 'Chỉ số, thọ, linh căn, thể chất'], ['tl', 'km', 'Tự xếp kinh mạch tốt nhất, tránh nghịch'], ['tl', 'dp', 'Linh điền, linh dược sắp chín'],
['tl', 'pb', 'Pháp bảo, nuốt món nào, dị văn'], ['tl', 'nl', 'Ấp trứng, nâng huyết mạch, tẩy dòng xấu'], ['td', 'hop', 'Mọi tin cần biết, chạm là tới'], ['td', 'san', 'Tự săn yêu thú an toàn, hái thuốc, nhật ký'],
['td', 'rr', 'Roll tư chất không tốn gì'], ['tim', 'tk', 'Tìm món, quái, nơi, tông môn, sự kiện'], ['tim', 'canh', 'Canh món: báo đấu giá, quái mang món'], ['tim', 'db', 'Dị bảo: ở đâu, còn bao lâu'], ['tim', 'ct', 'Làm được gì, thiếu gì, mua ở đâu'],
['th', 'qd', 'Sự kiện, cơ duyên, chỗ linh khí quanh đây'], ['th', 'bc', 'Trợ lý bí cảnh, Triều Khư'], ['th', 'nm', 'Người quen, đạo lữ, kẻ thù'], ['th', 'tm', 'Tông môn, kỳ tuyển đồ'],
['them', 'mat', 'Giảm sáng, lọc ánh sáng xanh ban đêm']];
for (const [g, k, mo] of CO) { const gr = GROUPS.find((x) => x.k === g); const it = gr && gr.items.find((x) => x.k === k); if (!it) continue;
b.append(line(it.ten + ' · ' + mo, btn('📍 Đi tới', () => { act('mod có gì ' + g + '/' + k); for (const l of [...LIVE]) safe(() => l.open && l.open(g, k)); }, 'nut-nho'))); }
}, false, 'Danh sách chức năng · Đi tới'));
a.append(section('gt_hd', '📖 Cách dùng (4 phần)', (b) => {
for (const [k, t] of [['1. Nút mèo', 'Chạm mở / đóng, kéo để dời. Dấu ! = có việc: 1 việc thì chạm là tới đúng dòng, nhiều việc thì mở Hộp tin.'],
['2. 5 nhóm', 'Tu luyện (Lộ trình, nhân vật, kinh mạch, động phủ, pháp bảo, ngự linh) · Tự động (Hộp tin, Tự săn + nhật ký, Luân Hồi) · Tìm đồ (Canh đồ, Dị bảo, 🔍 Tìm: ô tìm to cho món, quái, đơn phương, nơi, tông môn, sự kiện, Chế tạo) · Hồng Trần (Quanh đây, Bí cảnh, Quan hệ, Tông môn) · Thêm (Cài đặt, Bảo vệ mắt, Hướng dẫn, Ủng Hộ).'],
['3. Dấu', '! tím Nguy · ! đỏ Cần làm · ● vàng Nên · ✓ xanh Ổn. Chạm (i) để đọc giải thích.'],
['4. Khi lỗi', 'Phần lỗi tự tắt, phần khác vẫn chạy. Cài đặt → Sao lưu → 📦 Báo lỗi, gửi file vào nhóm hoặc Discord.']]) b.append(el('div', S.txt, k + ': ' + t));
}, true));
a.append(hopCapNhat());
a.append(nhom('Thông báo',
pick('Mức báo', 'bao', [['quan', 'Quan trọng'], ['tat_ca', 'Tất cả'], ['tat', 'Tắt']], tip4('Dấu ! trên nút mèo.', 'Quan trọng: chỉ tin đỏ lên dấu !; Tất cả: tin vàng cũng lên.', 'không dấu, chỉ ghi Nhật ký.', 'Quan trọng')),
fold('gt_bao', 'Từng loại tin', 'Đỏ · Vàng · Nhật ký · Tắt', (body) => {
for (const [k, l, d, tip] of NLOAI) { const opts = NGUY.includes(k) ? [['do', 'Đỏ'], ['vang', 'Vàng']] : [['do', 'Đỏ'], ['vang', 'Vàng'], ['nk', 'Nhật ký'], ['tat', 'Tắt']];
body.append(hang(l, tip + ' Mặc định: ' + NTEN[d] + '.' + (NGUY.includes(k) ? ' Tin nguy: thấp nhất là Vàng.' : ''), chonNut(opts, (v) => ((CFG.baoLoai || {})[k] || d) === v, (v) => { CFG.baoLoai = Object.assign({}, CFG.baoLoai, { [k]: v }); if (CFG.boDem) CFG.boDem[k] = 0; saveCfg(); act('báo ' + k + '=' + v); cdChay('kiem', runChecks); }))); }
body.append(batTat('Nhắc chén trà (tối đa 3 lần cả đời mod)', () => CFG.nhacTra !== false, (v) => { CFG.nhacTra = v; }, tip4('Sau khi mod giúp vượt cửa khó (đột phá cảnh giới lớn), ghi 1 dòng Nhật ký.', 'ghi.', 'không bao giờ nhắc.', 'Bật; ghé Cảm ơn là thôi hẳn')));
})),
nhom('Chơi',
pick('Hé lộ trong sự kiện hiện', 'heLoKieu', [['tu', 'Tự động'], ['chu', 'Chữ'], ['dau', 'Dấu']], tip4('Chữ: một dòng nhỏ dưới lựa chọn, đọc luôn không cần chạm. Dấu: icon gọn ở mép phải, chạm (máy tính: rê chuột) để xem. Chạm dấu hay dòng chữ không bao giờ chọn lựa chọn.', '', '', 'Tự động: Chữ ở mọi máy'), () => safe(xoaHL)),
batTat('🧬 Gợi ý Build hợp tư chất', () => CFG.build !== false, (v) => { CFG.build = v; rebuildAll(); }, tip4('Trong mục Nhân vật: gợi ý công pháp, kinh mạch, tông môn hợp linh căn + thể chất của bạn.', '', '', 'Bật')),
pick('Mức hé lộ', 'heLoMuc', [['gon', 'Gọn'], ['du', 'Đủ']], tip4('Gọn: chỉ hiện phần thưởng chắc chắn, cái hại, đối thủ mạnh hơn bạn và tỉ lệ bại cao. Bỏ lựa chọn lặp lại kiểu săn yêu, đánh vừa sức. Đủ: hiện tất cả.', '', '', 'Mặc định Đủ (bật Hé lộ là soi hết)'), () => safe(xoaHL)),
...Object.keys(CFG.tat).filter((k) => CD_TEN[k]).map((k) => hang('🔌 ' + CD_TEN[k], 'Đang tắt' + (CFG.tat[k].tu ? ' (tự tắt vì lỗi lặp' + (CFG.tat[k].mod ? ', có thể do mod ' + CFG.tat[k].mod : '') + ')' : ' (bạn đã tắt)') + '. Bấm Bật lại để dùng tiếp.', btn('Bật lại', () => { cdDat(k, false); rebuildAll(); }, 'nut-nho'))),   // 4.4.4
pick('Khi bấm 📍 Đi tới', 'diToi', [['ghim', 'Ghim'], ['di', 'Đi luôn']], tip4('Ghim: bản đồ bay tới, cắm dấu, nhân vật đứng yên. Đi luôn: game hỏi rồi đi.', '', '', 'Ghim')),
tg('💎 Báo sự kiện lớn', () => CFG.suKienLon !== false, (v) => { CFG.suKienLon = v; }, tip4('Sự kiện trong tầm đi lại có phần thưởng lớn thì báo vàng vào Hộp tin, kèm Đi tới.', 'báo.', 'không báo.', 'Bật')),
tg('Vẽ dấu bản đồ', () => Object.values(CFG.map || {}).some(Boolean), (v) => { CFG.map = { hen: v, canh: v, dibao: v, thu: v }; }, tip4('Vòng màu trên bản đồ: hẹn (xanh), món canh (vàng), dị bảo (tím), kẻ thù (đỏ).', 'vẽ.', 'bản đồ sạch.', 'Tắt'))),
nhom('Giao diện',
fold('gt_gd', 'Giao diện theo thiết bị', 'Cỡ khung, chữ, vị trí nhóm', (body) => { body.append(pick('Chế độ nhẹ', 'nhe', [['tu', 'Tự động'], ['bat', 'Bật'], ['tat', 'Tắt']], tip4('Tắt hiệu ứng chuyển động, bóng đổ cho mượt. Tự động: máy yếu tự bật.', '', '', 'Tự động'), rebuildAll)); body.append(pick('Kiểu khung', 'kieuMay', [['tu', 'Tự chọn'], ['hep', 'Hẹp'], ['thuong', 'Thường']], tip4('Hẹp: thanh nhóm chỉ còn icon, mục trượt ngang, hợp máy nhỏ hoặc chữ to.', '', '', 'Tự chọn (mod đo bề rộng màn hình và cỡ chữ game)'), rebuildAll)); safe(() => VIEWS.gd(body)); }),
fold('gt_phim', 'Phím / nút', 'Phím tắt, nút nổi', (body) => {
const goi = [['f', 'F'], ['w', 'W'], ['z', 'Z'], ['`', '`'], ['', 'Tắt']]; if (CFG.phim && !goi.some((x) => x[0] === CFG.phim)) goi.splice(3, 0, [CFG.phim, CFG.phim.toUpperCase()]);
body.append(hang('Phím mở mod (máy tính)', tip4('Phím mở / đóng mod.', '', '', 'F'), chonNut(goi, (v) => (CFG.phim || '') === v, (v) => { CFG.phim = v; saveCfg(); act('gán phím ' + (v || 'tắt')); safe(mountFab); })),
tg('Hiện nút nổi', () => CFG.fab, (v) => { CFG.fab = v; mountFab(); }, tip4('Nút mèo trên màn hình.', 'hiện.', 'mở bằng bảng Hộ Đạo của game hoặc phím.', 'Bật')),
pick('Cỡ nút nổi', 'fabCo', [[0.8, '80%'], [1, '100%'], [1.2, '120%'], [1.5, '150%']], 'Cỡ nút mèo.', () => safe(mountFab)),
tg('Chạm ngoài khung thì thu', () => CFG.an, (v) => { CFG.an = v; }, tip4('Chạm bản đồ là khung mod tự đóng.', 'tự thu.', 'chỉ đóng bằng ✕.', 'Bật')));
})));
a.append(section('gt_kiep', '💾 Sao lưu kiếp', (b) => {
b.append(el('div', S.sub, 'Mod tự cất bản save của kiếp vào bộ nhớ riêng của trình duyệt (không đụng chỗ lưu của game) lúc vừa vào bí cảnh và lúc tu vi đầy sắp đột phá lớn. Giữ ' + (CFG.saoLuuSo || 3) + ' bản gần nhất. Có chuyện thì Khôi phục.'));
b.append(batTat('💾 Tự sao lưu', () => CFG.saoLuu === true, (v) => { CFG.saoLuu = v; }, 'Mặc định Tắt (mượt nhất): mod chỉ nhắc trước đột phá và lúc vào bí cảnh. Bật: tự sao lưu đúng 2 lúc đó, lúc máy rảnh. Mỗi bản khoảng 1 MB, chỉ nằm trên máy này.'), batTat('Nhắc sao lưu đúng lúc', () => CFG.nhacSL !== false, (v) => { CFG.nhacSL = v; }, 'Đột phá tỉ lệ thấp thì hiện 1 dòng nhỏ kèm nút 💾. Đã sao lưu gần đây thì tự ẩn. Mặc định: Bật.'));
const list = el('div', 'display:grid;gap:5px'); b.append(row(btn('💾 Sao lưu ngay', async () => { const ok = await saoLuu('tay'); toast(ok ? 'Đã sao lưu kiếp.' : 'Chưa sao lưu được (chưa vào kiếp?).'); ve(); }, 'nut-chinh')), list);
const ve = async () => { const all = await bkAll().catch(() => []); list.replaceChildren(); if (!all.length) { list.append(el('div', S.sub, 'Chưa có bản nào.')); return; }
for (const x of all) { const c = card(x.ten + ' · ' + x.cg, 'Năm game ' + Math.floor(x.nam) + ' · ' + (SL_TEN[x.why] || x.why) + ' · lúc ' + new Date(x.t).toLocaleString('vi-VN'), null);
c.append(row(btn('↺ Khôi phục', async () => { const w = WIN.el; if (w) w.style.display = 'none';
const ok = await safe(() => TT.ui.confirm({ title: 'Khôi phục bản sao lưu?', text: 'Kiếp đang chơi sẽ quay về lúc ' + x.ten + ', năm ' + Math.floor(x.nam) + ' (' + (SL_TEN[x.why] || x.why) + '). Mọi thứ sau thời điểm đó mất. Nên Sao lưu ngay bản hiện tại trước.', ok: 'Khôi phục' }), Promise.resolve(false));
if (w && WIN.el === w) w.style.display = 'flex'; if (!ok) return; try { TT.game.importSave(x.data); CTX_RUN = null; act('khôi phục sao lưu'); toast('Đã khôi phục.'); } catch (e) { toast('Không khôi phục được: ' + (e.message || e)); } }, 'nut-phu'),
btn('⬇ Tải file', () => { taiVe('van-kiep-tu-tien-' + norm(x.ten).replace(/\s+/g, '-') + '-nam' + Math.floor(x.nam) + '.vkt', x.data); }, 'nut-nho'))); list.append(c); } };
ve();
}, false, 'Tự cất trước khi vào bí cảnh / đột phá lớn · khôi phục'));
a.append(section('gt_an', '↺ Hiện lại · không che game', (b) => {
const nb = safe(() => notiList().filter((x) => x.bo).length, 0); const nq = Object.keys(CFG.san.boQua || {}).length; const ns = Object.keys(AUTO.skipEnemy || {}).length; const nd = Object.values(OPEN).filter((v) => v === false).length;
const r0 = (t, n, f) => line(t + ' · ' + n, n ? btn('↺ Hiện lại', () => { f(); act('hiện lại: ' + t); again(); }, 'nut-nho') : null, n ? null : 'var(--muc-nhat)');
b.append(r0('Tin Hộp tin đã bỏ qua', nb, () => { for (const x of notiList()) x.bo = false; notiSave(); notiPaint(); }),
r0('Yêu thú đánh dấu Không đánh', nq, () => { CFG.san.boQua = {}; saveCfg(); }),
r0('Yêu thú tự săn bỏ qua trong lượt này', ns, () => { AUTO.skipEnemy = {}; }),
r0('Mục đã thu gọn', nd, () => { for (const k of Object.keys(OPEN)) if (OPEN[k] === false) delete OPEN[k]; lsSet('open', OPEN); }),
line('Hướng dẫn Bắt đầu nhanh', btn('↺ Xem lại', () => { CFG.tour = 0; OPEN.gt_tour = true; lsSet('open', OPEN); saveCfg(); for (const l of [...LIVE]) safe(() => l.open && l.open('them', 'hd')); }, 'nut-nho')));
b.append(batTat('Điện thoại: tự thu nhỏ khi game mở sự kiện, trận, bí cảnh', () => CFG.thuNho !== false, (v) => { CFG.thuNho = v; }, 'Mặc định Bật. Game vừa mở sự kiện, trận đánh hay vào bí cảnh thì mod tự thu về nút mèo để không che nút của game; xong việc thì mở lại đúng chỗ cũ. Đang tự săn thì không thu. Máy tính (khung neo trái) không cần.'));
}, false, 'Tin, yêu thú đã ẩn · hướng dẫn · thu nhỏ khi game bận'));
a.append(section('gt_luu', '🔁 Mã cài đặt · chuyển máy', (b) => {
const box = input('Dán mã cài đặt vào đây…', '');
b.append(row(btn('Xuất', () => { const o = { cfg: Object.assign({}, CFG, { winPos: null, fabPos: null }), open: OPEN };
const code = 'HTT1.' + btoa(unescape(encodeURIComponent(JSON.stringify(o)))); const ok = safe(() => { navigator.clipboard.writeText(code); return true; }, false); box.value = code; toast(ok ? 'Đã chép mã cài đặt.' : 'Mã đã hiện trong ô, hãy tự chép.'); act('xuất cài đặt'); }, 'nut-chinh'),
btn('Nhập', () => { const t = box.value.trim(); if (!t.startsWith('HTT1.')) { toast('Mã không đúng.'); return; }
const o = safe(() => JSON.parse(decodeURIComponent(escape(atob(t.slice(5))))), null); if (!o || typeof o.cfg !== 'object') { toast('Mã hỏng, chép lại thử.'); return; }
const keep = { winPos: CFG.winPos, fabPos: CFG.fabPos }; Object.assign(CFG, o.cfg, keep); saveCfg(); if (o.open) { Object.assign(OPEN, o.open); lsSet('open', OPEN); } AUC.sig = ''; act('nạp cài đặt'); toast('Đã nạp cài đặt.'); safe(applyEye); safe(mountFab); rebuildAll(); }, 'nut-nho')), box);
const off = Object.entries(DISABLED); if (off.length) b.append(el('div', S.txt + ';color:' + MUC.do, '🔒 Đang tạm tắt: ' + off.map(([k]) => k).join(', ')));
b.append(batTat('Kèm file save vào file báo lỗi', () => CFG.loiKemSave !== false, (v) => { CFG.loiKemSave = v; }, tip4('Người sửa mở đúng tình huống lỗi.', 'kèm save.', 'chỉ gửi máy, phiên bản, lỗi.', 'Bật')));
b.append(el('div', S.sub, 'Xuất / Nhập: mang cài đặt sang máy khác. Báo lỗi nằm ở ô đầu Cài đặt.'));
}, false, 'Xuất · Nhập mã cài đặt'));
if (DEV_MO) a.append(section('gt_dev', '🛠 Dành cho người làm mod', (b) => {   /* 4.6.5: chỉ hiện khi đã mở khóa */
b.append(el('div', S.txt + ';color:' + MUC.do, '⚠ Chỉ dành cho người làm mod. Người chơi không cần mở; mở cũng không đổi gì trong game.'));
b.append(el('div', S.txt, 'Các nút dưới lấy dữ liệu game để người làm mod cập nhật mod khi game đổi. Người chơi không cần bấm, bấm cũng không thay đổi gì trong game.'));
b.append(el('div', S.sub, 'Game ' + safe(() => TT.gameVersion, '?') + ' · mod ' + VER + '. Tải lần lượt 3 tệp rồi gửi người làm mod.'));
const xin = (f) => async () => { if (await hoiChac('Lấy dữ liệu game?', 'Nút này dành cho người làm mod. Người chơi không cần bấm, bấm cũng không đổi gì trong game.')) f(); };
b.append(row(btn('📄 Báo cáo tự kiểm', xin(() => { if (taiVe('doi-chieu-ho-tro-tan-thu-' + ngayGio() + '.json', goiBaoCao(), 'application/json')) toast('Đã tải báo cáo tự kiểm.'); act('tải báo cáo đối chiếu'); }), 'nut-nho'),
btn('🧩 Code game', xin(() => taiFileGame('js')), 'nut-nho'), btn('📚 Nội dung game', xin(() => taiFileGame('json')), 'nut-nho'), btn('📦 Cả bộ game', xin(() => taiBoGame()), 'nut-nho')));
b.append(el('div', S.sub, '📦 Cả bộ game: code + dữ liệu + bản đồ (không kèm ảnh, âm thanh) thành 1 tệp zip, để người làm mod chạy thử mod trên đúng bản game mới.'));
}, false, 'Lấy dữ liệu game khi game cập nhật'));
},
timc() { /* ô Tìm chung được gắn ở showItem (giữ 1 ô qua các lần vẽ lại) */ },
mat(a) {
const lv = (label, key, tip) => hang(label, tip, chonNut([[0, 'Tắt'], [1, 'Nhẹ'], [2, 'Vừa'], [3, 'Mạnh']], (v) => Number(CFG[key] || 0) === v, (v) => { CFG[key] = v; saveCfg(); act('mắt ' + key + '=' + v); applyEye(); }));
a.append(el('div', S.sub, 'Chơi lâu, chơi đêm cho đỡ mỏi mắt. Chỉ phủ màu lên màn hình, không đổi gì trong game.'),
lv('Chế độ đêm', 'dem', 'Giảm sáng 10 / 20 / 30%. Mặc định: Tắt.'), lv('Lọc ánh sáng xanh', 'loc', 'Phủ màu ấm trong suốt. Mặc định: Tắt.'),
batTat('Tự bật Vừa từ 19 giờ tới 6 giờ', () => CFG.demTuDong, (v) => { CFG.demTuDong = v; }, 'Theo giờ trên máy. Mặc định: Tắt.', applyEye));
},
km(a, ctx, again) {
const K = C('character/kinh_mach'); const L = C('character/meridianLoadout'); const ct = ctx.content; const nv = ctx.run.nhanVat;
if (!K.tinhKinhMach || !K.validPlacements) { a.append(card('🔒 Phần này tạm tắt', 'Bản game này đổi hàm kinh mạch, mod chưa khớp.', 'vang')); return; }
const ban = inTrip() ? 'Đang ở trong bí cảnh' : safe(() => K.banViec(ctx), null);
const slots = safe(() => L.loadoutsOf(nv), []) || []; const act0 = safe(() => L.activeLoadout(nv), 0) || 0;
const TEN_BO = ['Bộ 1 · Chiến đấu', 'Bộ 2 · Bế quan, đột phá', 'Bộ 3 · tự do'];
const tinh = (n0) => safe(() => K.tinhKinhMach(n0, ct), null);
const bq = el('div', S.card + ';border-left:5px solid ' + MUC.xanh + ';display:grid;gap:4px');
bq.append(el('div', 'font-weight:700;' + F(14), '🧘 Bế quan'));
const b2 = slots[1] ? safe(() => L.previewLoadout(nv, ct, 1), null) : null; let mo = '';
if (slots.length < 2) mo = 'Chưa có bộ 2: mở thêm ở bảng Kinh mạch của game (mod không tự mở).';
else if (act0 === 1) mo = 'Đang dùng bộ bế quan ✓. Bấm để mở Bế quan.';
else if (!b2 || !b2.ok || !(b2.pieces || []).length) mo = 'Bộ 2 chưa xếp mảnh: chọn Mục tiêu Bế quan bên dưới → Tính → Áp (khi đang ở bộ 2).';
else { const n2 = structuredClone(nv); n2.kinhMach.manh = b2.pieces.map((p) => ({ ...p })); const k2 = tinh(n2) || {}; const bd = k2.biDong || {};
mo = 'Đổi sang Bộ 2 (đột phá +' + num((bd.dot_pha || 0) * 100, 1) + '%, kháng tâm ma +' + num((bd.khang_tam_ma || 0) * 100, 1) + '%, linh lực ' + num(k2.linhLuc || 0, 1) + ') rồi mở Bế quan.'; }
{ const b1 = slots.length >= 2, b2ok = act0 === 1 || !!(b2 && b2.ok && (b2.pieces || []).length);
const st = (ok, t) => el('div', S.txt + ';color:' + (ok ? MUC.xanh : 'var(--muc)'), (ok ? '✓ ' : '○ ') + t);
bq.append(st(b1, '① Có bộ 2' + (b1 ? '' : ' · mở thêm ở bảng Kinh mạch của game')), st(b2ok, '② Bộ 2 đã xếp' + (b2ok ? '' : ' · chọn Bế quan ở ⚙ Tùy chọn rồi bấm Tự xếp')), st(false, '③ Bế quan'), el('div', S.sub, mo)); }
const coThe = slots.length > 1 && (act0 === 1 || (b2 && b2.ok && (b2.pieces || []).length));
const nutBQ = btn('🧘 Bế quan với bộ 2', () => { if (ban) { toast(ban + ': xong việc rồi bấm lại.'); return; } if (act0 !== 1) { const r0 = safe(() => G().switchLoadout(1), 'x'); if (typeof r0 === 'string') { toast(r0); return; } }
CFG.bqDung = true; CFG.bqNam = ctx.run.nam; saveCfg(); act('bế quan bộ 2'); WIN.close();
let n = 0; const thu = () => { if (safe(() => vienSang(['Bế quan']), false) || ++n > 10) return; setTimeout(thu, 250); }; setTimeout(thu, 300); }, 'nut-chinh');
if (!coThe) { nutBQ.disabled = true; nutBQ.style.opacity = '.5'; } nutBQ.style.minHeight = '44px'; bq.append(nutBQ);
if (act0 === 1) bq.append(row(btn('⚔ Đổi về Bộ 1 · Chiến đấu', () => { if (ban) { toast(ban + ': đổi sau.'); return; } const r = safe(() => G().switchLoadout(0), 'x'); CFG.bqDung = false; saveCfg(); act('đổi bộ 1'); toast(typeof r === 'string' ? r : 'Đã đổi về Bộ 1.'); CTX_RUN = null; DATA_VER++; again(); }, 'nut-phu')));
else if (slots.length > 1) bq.append(row(btn('Chỉ đổi sang Bộ 2', () => { if (ban) { toast(ban + ': đổi sau.'); return; } const r = safe(() => G().switchLoadout(1), 'x'); act('đổi bộ 2'); toast(typeof r === 'string' ? r : 'Đã đổi sang Bộ 2.'); CTX_RUN = null; DATA_VER++; again(); }, 'nut-nho')));
a.append(fold('km_bq', '🧘 Bế quan · bộ 2', act0 === 1 ? 'Đang dùng bộ bế quan ✓' : 'Bộ 2 dồn đột phá, kháng tâm ma · chạm để xem', (b) => b.append(bq)));
a.append(el('div', S.sub, 'Đang dùng: ' + (TEN_BO[act0] || 'Bộ ' + (act0 + 1)) + '. Bộ 1 để đánh, bộ 2 để bế quan, bộ 3 tự do.'));
const cs = (km) => { const b = km.biDong || {}; return { 'Linh lực': km.linhLuc || 0, 'Tốc độ': b.toc_do || 0, 'Khí huyết': (b.khi_huyet || 0) * 100, 'Hộ thể': (b.ho_the || 0) * 100, 'Đột phá': (b.dot_pha || 0) * 100, 'Kháng tâm ma': (b.khang_tam_ma || 0) * 100, 'An tức': (b.an_tuc || 0) * 100, 'Uy lực chiêu': (km.chieu || []).reduce((x, c) => x + (c.uyLuc || 0), 0), 'Điểm nghịch': km.diemNghich || 0 }; };
const DV = { 'Khí huyết': '%', 'Hộ thể': '%', 'Đột phá': '%', 'Kháng tâm ma': '%', 'An tức': '%' };
const MT = { chien: 'Chiến đấu', bequan: 'Bế quan', dotpha: 'Đột phá' };
const mt = MT[CFG.kmMuc] ? CFG.kmMuc : (act0 === 1 ? 'bequan' : 'chien');
const PHAI = safe(() => [...ct.schools.values()], []) || []; const tuNhan = safe(() => { const st = fn('character/path', 'styleOf')(nv); return PHAI.find((x) => x.id === st || x.id === 'school.' + st)?.id || null; }, null);
const duong = CFG.kmDuong && PHAI.some((x) => x.id === CFG.kmDuong) ? CFG.kmDuong : tuNhan; const phaiDuong = PHAI.find((x) => x.id === duong) || null; const tagDuong = new Set((phaiDuong && phaiDuong.loc && phaiDuong.loc.tag) || []);
const hopDuong = (km) => tagDuong.size ? (km.manh || []).filter((m) => m && m.thong && (safe(() => ct.items.get(m.item)?.tag, []) || []).some((t) => tagDuong.has(t))).length : 0; const kieu = CFG.kmKieu || 'ky';
const cheNghich = CFG.kmNghich === false ? 'cho' : (CFG.kmNghichCD || 'can');
const KHOA_MT = mt === 'dotpha' ? ['Đột phá', 'Kháng tâm ma', 'An tức', 'Linh lực'] : mt === 'bequan' ? ['Tốc độ', 'Linh lực', 'Uy lực chiêu'] : ['Uy lực chiêu', 'Linh lực', 'Tốc độ', 'Khí huyết', 'Hộ thể'];
const chenh = (a2, b2) => { const A1 = cs(a2 || {}), B1 = cs(b2 || {}); let k0 = null, r0 = 0; for (const k of Object.keys(B1).filter((x) => KHOA_MT.includes(x))) { const r = (B1[k] - (A1[k] || 0)) / (Math.abs(B1[k]) + 1); if (r > r0) { r0 = r; k0 = k; } } return k0 ? k0.toLowerCase() + ' ' + num(B1[k0] - (A1[k0] || 0), 1) + (DV[k0] || '') + ' (~' + Math.round(r0 * 100) + '%)' : 'nhiều sức'; };
const KM_OUT = el('div', 'display:grid;gap:6px');
const tuyChon = fold('km_tc', '⚙ Tùy chọn', 'Mục tiêu: ' + MT[mt] + ' · ' + (kieu === 'ky' ? 'Kỹ' : 'Nhanh') + ' · ' + ({ can: 'tự cân nhắc nghịch', tranh: 'luôn tránh nghịch', cho: 'cho phép nghịch' })[cheNghich], (body) => body.append(
hang('Mục tiêu', 'Chiến đấu: linh lực, uy lực chiêu, khí huyết, hộ thể (đúng cách game tự đặt mảnh), ưu tiên món hợp đường tu. Bế quan: dồn tốc độ tu luyện trước, ô còn lại lấp món chiến đấu. Đột phá: dồn đột phá, kháng tâm ma, an tức, có tỉ lệ đột phá trước → sau tính bằng hàm game. Mặc định theo bộ đang dùng.',
chonNut([['chien', 'Chiến đấu'], ['bequan', 'Bế quan'], ['dotpha', 'Đột phá']], (v) => mt === v, (v) => { CFG.kmMuc = v; saveCfg(); again(); })),
...(mt === 'chien' && PHAI.length ? [hang('Đường tu', 'Ưu tiên món kinh mạch đúng đường (theo nhãn món của game). Tự nhận: phái game tính cho nhân vật' + (tuNhan ? ' (' + (PHAI.find((x) => x.id === tuNhan)?.ten || '') + ')' : '') + '. Đường không có món kinh mạch riêng (ngự thú, khôi lỗi…) thì xếp như Chiến đấu thường.',
(() => { const sel = el('select', 'padding:4px 8px'); for (const [v, t] of [['', 'Tự nhận'], ...PHAI.map((x) => [x.id, x.ten])]) { const o = el('option', null, t); o.value = v; if ((CFG.kmDuong || '') === v) o.selected = true; sel.append(o); } sel.onchange = () => { CFG.kmDuong = sel.value || null; saveCfg(); again(); }; return sel; })())] : []),
hang('Cách tính', 'Nhanh: xếp từng mảnh vào chỗ tốt nhất, vài giây, hợp máy yếu. Kỹ: mỗi bước thử mọi mảnh còn lại, lâu hơn nhưng thường tốt hơn.', chonNut([['nhanh', 'Nhanh'], ['ky', 'Kỹ']], (v) => kieu === v, (v) => { CFG.kmKieu = v; saveCfg(); again(); })),
hang('Món nghịch', 'Nghịch (theo code game): mỗi lượt đánh có 4% × điểm nghịch (tối đa 40%) bị phản phệ: lượt đó không sinh linh lực, mất 5% khí huyết. Tự cân nhắc (mặc định): bỏ nghịch nếu chỉ mất ít sức (≤ 15%), còn không thì giữ và nói rõ cái giá. Luôn tránh: không bao giờ đặt món gây nghịch. Cho phép: xếp như game.',
chonNut([['can', 'Tự cân nhắc'], ['tranh', 'Luôn tránh'], ['cho', 'Cho phép']], (v) => cheNghich === v, (v) => { CFG.kmNghich = v !== 'cho'; CFG.kmNghichCD = v === 'cho' ? 'can' : v; saveCfg(); again(); })),
fold('km_bang', '📊 Chỉ số trước / sau', 'Bảng so sánh đầy đủ', (b2) => b2.append(KM_OUT))));
const oKin = (km) => (km.manh || []).reduce((x, m) => x + (m && m.thong && Array.isArray(m.o) ? m.o.length : 0), 0);
const diem = (km) => { if (!km) return -1e9; const b = km.biDong || {}; const uy = (km.chieu || []).reduce((x, c) => x + (c.uyLuc || 0), 0); const lap = oKin(km) * (mt === 'bequan' ? 2 : 3);
const chienD = (km.linhLuc || 0) + (b.toc_do || 0) * 5 + uy / 10 + (b.khi_huyet || 0) * 60 + (b.ho_the || 0) * 60 - (km.diemNghich || 0) + lap;
if (mt === 'dotpha') return (b.dot_pha || 0) * 3000 + (b.khang_tam_ma || 0) * 400 + (b.an_tuc || 0) * 400 + (b.tho || 0) * 200 + (km.linhLuc || 0) * 0.05 - (km.diemNghich || 0) * 5 + lap;
if (mt === 'bequan') return (b.toc_do || 0) * 100000 + chienD;
return chienD * (1 + 0.04 * hopDuong(km)); };
const out = KM_OUT;
const moc = tinh(nv); const cu = cs(moc || {});
const veBang = (sau) => { const t = el('div', 'display:grid;grid-template-columns:1fr auto auto;gap:2px 10px;' + F(13));
for (const k of Object.keys(cu)) { const x = cu[k], y = sau ? sau[k] : null; if (!x && !y) continue; const d = y === null ? 0 : y - x;
t.append(el('span', null, k), el('span', 'text-align:right', num(x, 1) + (DV[k] || '')), el('span', 'text-align:right;font-weight:700;color:' + (y === null ? 'var(--muc-nhat)' : d > 0.05 ? MUC.xanh : d < -0.05 ? MUC.do : 'var(--muc-nhat)'), y === null ? '' : '→ ' + num(y, 1) + (DV[k] || ''))); }
return t; };
const say = el('div', S.sub); const tom = el('div', 'display:grid;gap:4px'); let KQ = null;
const kmKhoa = safe(() => seedKey() + '|' + JSON.stringify(nv.kinhMach.manh) + '|' + (nv.kinhMach.activeLoadout ?? ''), '');
if (KM_GIU.k && KM_GIU.k === kmKhoa && KM_GIU.tom) { tom.replaceChildren(...KM_GIU.tom.childNodes); out.replaceChildren(...KM_GIU.out.childNodes); KQ = KM_GIU.KQ; KM_GIU.tom = tom; KM_GIU.out = out; }
else { KM_GIU.k = ''; out.append(veBang(null)); }
const giai = (tranhX, baoTien, ms) => new Promise((xongP) => { const han = performance.now() + (ms || 2000);
const boNghich = new Set();
const sim = structuredClone(nv); const daDat = sim.kinhMach.manh.map((p) => p.item);
for (const id of daDat) sim.tuiDo[id] = Math.max(1, sim.tuiDo[id] || 0);
sim.kinhMach.manh = [];
const daNgo = new Set(sim.kinhMach.daLinhNgo || []); sim.kinhMach.mastery = sim.kinhMach.mastery || {};
const moi = new Set(); for (const id of Object.keys(sim.tuiDo)) if (!daNgo.has(id) && safe(() => K.laManh(ct.items.get(id)) && K.namLinhNgo(ct.items.get(id)) > 0, false)) { sim.kinhMach.mastery[id] = 0; moi.add(id); }
const ung = [...new Set([...Object.keys(sim.tuiDo).filter((id) => (sim.tuiDo[id] || 0) > 0 && safe(() => K.laManh(ct.items.get(id)), false)), ...daDat])]
.filter((id) => id !== nv.natal?.item)
.sort((x, y) => { const X = ct.items.get(x), Y = ct.items.get(y); return ((Y.loai === 'cong_phap') - (X.loai === 'cong_phap')) || ((Y.pham_cap || 0) - (X.pham_cap || 0)); });
let best = diem(tinh(sim)); const ROT = [0, 1, 2, 3]; let i = 0, vong = 0; const conLai = new Set(ung);
const tryPiece = (id) => { let top = null; for (const p of safe(() => K.validPlacements(sim, ct, id, ROT), []) || []) { sim.kinhMach.manh.push(p); const km = tinh(sim); sim.kinhMach.manh.pop();
const m0 = km && km.manh[km.manh.length - 1]; if (!(m0 && m0.thong)) continue;
if (tranhX && (km.diemNghich || 0) > 0) { boNghich.add(id); continue; }
const s0 = diem(km); if (!top || s0 > top.s) top = { p, s: s0 }; } return top; };
const xong = () => { const sau = tinh(sim); const plan = sim.kinhMach.manh.map((p) => ({ ...p })); for (const p of plan) boNghich.delete(p.item); xongP({ plan, sau, moi, boNghich, d: diem(sau) }); };
const VONG = kieu === 'nhanh' ? 1 : 3;
const buoc = () => { const t0 = performance.now();
while (performance.now() - t0 < 25) {
{
if (!sim._ky) { sim._ky = 1; sim.kinhMach.manh = nv.kinhMach.manh.map((p) => ({ ...p }));
if (tranhX) { let km0 = tinh(sim); let lan = 0; while (km0 && (km0.diemNghich || 0) > 0 && sim.kinhMach.manh.length && lan++ < 30) {   // tháo đúng món gây nghịch
let tot = -1, tn = 1e9; for (let k = 0; k < sim.kinhMach.manh.length; k++) { const bo = sim.kinhMach.manh.splice(k, 1)[0]; const n2 = tinh(sim)?.diemNghich || 0; sim.kinhMach.manh.splice(k, 0, bo); if (n2 < tn) { tn = n2; tot = k; } }
if (tot < 0) break; boNghich.add(sim.kinhMach.manh[tot].item); sim.kinhMach.manh.splice(tot, 1); km0 = tinh(sim); } }
best = diem(tinh(sim)); for (const p of sim.kinhMach.manh) conLai.delete(p.item); vong = 0; return setTimeout(buoc, 0); }
if (vong >= VONG || performance.now() > han) return xong();
const het = () => performance.now() - t0 > 50 || performance.now() > han;
if (!sim._st) { sim._doi = false; sim._ds = [...conLai].sort((x, y) => (ct.items.get(y)?.pham_cap || 0) - (ct.items.get(x)?.pham_cap || 0)).slice(0, 30); sim._st = 1; }
if (sim._st === 1) { while (sim._ds.length) { if (het()) break; const id = sim._ds.shift(); if (!conLai.has(id)) continue; const top = tryPiece(id); if (top && top.s > best + 1e-6) { sim.kinhMach.manh.push(top.p); best = top.s; conLai.delete(id); sim._doi = true; } }
if (sim._ds.length) break; sim._st = 2; sim._k = sim.kinhMach.manh.length - 1; }
if (sim._st === 2) { for (; sim._k >= 0; sim._k--) { if (het()) break; const k = Math.min(sim._k, sim.kinhMach.manh.length - 1); if (k < 0) break; const bo = sim.kinhMach.manh.splice(k, 1)[0]; const goc = diem(tinh(sim)); let tot = null;
for (const id of [bo.item, ...[...conLai].slice(0, 14)]) { const top = tryPiece(id); if (top && (!tot || top.s > tot.s)) tot = { ...top, id }; }
if (tot && tot.s > best + 1e-6 && tot.id !== bo.item) { sim.kinhMach.manh.push(tot.p); best = tot.s; conLai.delete(tot.id); conLai.add(bo.item); sim._doi = true; }
else if (goc > best + 1e-6) { best = goc; conLai.add(bo.item); sim._doi = true; }
else sim.kinhMach.manh.splice(k, 0, bo); }
if (sim._k >= 0 && performance.now() <= han) break; }
sim._st = 0; vong = sim._doi ? vong + 1 : VONG; break; } }
baoTien(sim.kinhMach.manh.length + ' mảnh · vòng ' + (vong + 1) + '/' + VONG); setTimeout(buoc, 0); };
setTimeout(buoc, 0);
});
const runBtn = btn('✨ Tự xếp tốt nhất', async () => {
if (ban) { say.textContent = ban + ': chờ rảnh rồi tính.'; return; }
runBtn.disabled = true; tom.replaceChildren(); act('tính kinh mạch ' + mt + ' ' + kieu + ' ' + cheNghich);
const tien = (pha) => (t) => { say.textContent = 'Đang tính' + pha + '… ' + t + ' (không đổi gì trong game)'; };
let R; let giuNghich = null;
try {
if (cheNghich === 'cho') R = await giai(false, tien(''));
else if (cheNghich === 'tranh') R = await giai(true, tien(''));
else { // Tự cân nhắc: so cách tránh nghịch với cách cho phép nghịch (như game). Bỏ nghịch mất quá 15% sức thì giữ, và nói rõ cái giá.
const A = await giai(true, tien(' (1/2)'), 1000); const B = await giai(false, tien(' (2/2)'), 1000);
const dMoc = diem(moc); const tot2 = B.d > dMoc + 1e-6 ? B : { plan: [], sau: moc, moi: new Set(), boNghich: new Set(), d: dMoc, giu: true };
const nB = tot2.sau?.diemNghich || 0; const nA = A.sau?.diemNghich || 0;
if (!nB) R = tot2.giu ? tot2 : (A.d >= tot2.d ? A : tot2);
else if (!nA && A.d >= tot2.d - Math.abs(tot2.d) * 0.03) R = A;
else { R = tot2; giuNghich = { n: nB, mat: chenh(A.sau, tot2.sau) }; }
}
} catch (e) { note(e); runBtn.disabled = false; say.textContent = 'Không tính được, thử lại.'; return; }
runBtn.disabled = false;
const { plan, sau, moi, boNghich } = R; const tranhR = !giuNghich && cheNghich !== 'cho';
const hetNghich = tranhR && (moc?.diemNghich || 0) > 0 && (sau?.diemNghich || 0) === 0 && plan.length > 0;
const tot = !R.giu && (R.d > diem(moc) + 1e-6 || (hetNghich && (cheNghich === 'tranh' || R.d >= diem(moc) - Math.abs(diem(moc)) * 0.03)));
if (!tot && R.giu && !giuNghich) { out.replaceChildren(veBang(null)); runBtn.disabled = false; say.textContent = '✓ Cách đang xếp đã tốt nhất · kinh mạch đã kín ' + oKin(moc || {}) + ' ô.'; return; }
if (!tot && giuNghich) { out.replaceChildren(veBang(null)); runBtn.disabled = false; tom.append(el('div', S.card + ';border-left:5px solid #c58a1a;display:grid;gap:4px'));
tom.firstChild.append(el('div', 'font-weight:700;' + F(14), '✓ Cách đang xếp vẫn tốt nhất'), el('div', S.txt + ';color:#8a5a00', '⚠ Đang có ' + giuNghich.n + ' điểm nghịch: mỗi lượt đánh ' + Math.round(Math.min(0.4, 0.04 * giuNghich.n) * 100) + '% bị phản phệ (lượt đó không sinh linh lực, mất 5% khí huyết). Bỏ nghịch thì mất ' + giuNghich.mat + ', nên Mèo giữ nguyên. Muốn bỏ hẳn: ⚙ Tùy chọn → Luôn tránh.'));
say.textContent = ''; return; }
const A0 = cs(moc || {}), B0 = cs(sau || {}); const ds = []; for (const k of Object.keys(A0)) { if (/nghịch/i.test(k)) continue; const d = (B0[k] || 0) - (A0[k] || 0); if (Math.abs(d) >= 0.05) ds.push([k, d]); }
ds.sort((x, y) => ((y[1] > 0) - (x[1] > 0)) || (Math.abs(y[1]) / (Math.abs(A0[y[0]]) + 1) - Math.abs(x[1]) / (Math.abs(A0[x[0]]) + 1)));
const oThem = oKin(sau || {}) - oKin(moc || {});
KQ = { bo: TEN_BO[act0] || 'Bộ ' + (act0 + 1), ds: ds.slice(0, 3).map(([k, d]) => k.toLowerCase() + ' ' + (d > 0 ? '+' : '') + num(d, 1) + (DV[k] || '')), nghich: tranhR ? boNghich.size : 0, het: hetNghich };
say.textContent = tot ? '' : 'Cách đang xếp đã tốt nhất theo mục tiêu này, không cần đổi.';
out.replaceChildren(veBang(tot ? B0 : null));
if (!tot) return;
const the = el('div', S.card + ';border-left:5px solid ' + MUC.xanh + ';display:grid;gap:4px'); tom.append(the);
the.append(el('div', 'font-weight:700;' + F(14), '✨ ' + (KQ.ds.join(' · ') || 'giữ chỉ số') + (KQ.nghich ? ' · loại ' + KQ.nghich + ' món nghịch' : '') + (hetNghich ? ' · hết nghịch' : '') + (oThem > 0 ? ' · kín thêm ' + oThem + ' ô' : '')),
el('div', S.sub, 'Mục tiêu ' + MT[mt] + ' · ' + plan.length + ' mảnh · bấm Áp dụng để đổi trong game'));
if (mt === 'dotpha') safe(() => { const CB = fn('progress/dot_pha', 'chuanBiDotPha'); if (!CB) return; const dpOf = (manh) => { const sim = structuredClone(nv); sim.kinhMach.manh = manh.map((p) => ({ ...p })); return safe(() => CB({ ...ctx, run: { ...ctx.run, nhanVat: sim } }, { dan: [], thieuDot: 0 }), null); };
const d0 = dpOf(nv.kinhMach.manh), d1 = dpOf(plan); if (!d0 || !d1 || typeof d1.tiLe !== 'number') return; const tm = (d) => d && d.tamMa ? ' · tâm ma ' + ({ thuong: 'thường', tinh_anh: 'tinh anh', boss: 'mạnh' }[d.tamMa.muc] || d.tamMa.muc) : '';
the.append(el('div', S.txt + ';font-weight:700;color:var(--chu-do,#7a1f1a)', '🎯 Tỉ lệ đột phá ' + Math.round((d0.tiLe || 0) * 100) + '% → ' + Math.round(d1.tiLe * 100) + '%' + tm(d1) + (d1.chan ? ' · chưa đột phá được: ' + d1.chan : '')));
if (typeof G().dotPha === 'function' && !d1.chan) the.append(row(btn('🧘 Mở màn Đột phá của game', () => { act('mở đột phá'); WIN.close(); safe(() => G().dotPha()); }, 'nut-phu'))); });
const nS = sau?.diemNghich || 0;
if (nS > 0) the.append(el('div', S.txt + ';color:#8a5a00', '⚠ Còn ' + nS + ' điểm nghịch: mỗi lượt đánh ' + Math.round(Math.min(0.4, 0.04 * nS) * 100) + '% bị phản phệ (lượt đó không sinh linh lực, mất 5% khí huyết)' + (giuNghich ? '. Mod giữ lại vì bỏ nghịch thì mất ' + giuNghich.mat + '. Muốn bỏ hẳn: ⚙ Tùy chọn → Luôn tránh.' : '.')));
if (plan.some((p) => moi.has(p.item))) the.append(el('div', S.sub, 'Món mới gắn lần đầu chỉ có 50% lực, đeo lâu (lĩnh ngộ) mới đủ. Số trên đã tính theo lúc vừa gắn.'));
{ const cu = new Set(nv.kinhMach.manh.map((p) => p.item)); const them = plan.filter((p) => !cu.has(p.item)); const thao = [...cu].filter((id) => !plan.some((p) => p.item === id));
const hangMon = (lab, ids, mau) => { if (!ids.length) return; const r = el('div', 'display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center'); r.append(el('span', 'font-weight:700;color:' + mau + ';' + F(12.5), lab));
for (const id of ids) { const m = el('span', 'display:inline-flex;align-items:center;gap:3px;' + F(12.5)); const ic = safe(() => icon(id, 20), null); if (ic) m.append(ic); m.append(document.createTextNode(itemName(ctx, id) + (moi.has(id) ? ' (mới)' : ''))); r.append(m); } out.append(r); };
hangMon('＋ Gắn:', them.map((p) => p.item), '#2f7a3f'); hangMon('− Tháo:', thao, '#b8322a'); if (!them.length && !thao.length) out.append(el('div', S.sub, 'Chỉ xoay / dời vị trí ' + plan.length + ' mảnh.')); }
the.append(row(btn('✓ Áp dụng', () => { KM_GIU.k = ''; apDung(plan, nv.kinhMach.manh.map((p) => ({ ...p }))); }, 'nut-chinh'), btn('Bỏ', () => { KM_GIU.k = ''; tom.replaceChildren(); out.replaceChildren(veBang(null)); }, 'nut-phu')));
Object.assign(KM_GIU, { k: kmKhoa, tom, out, KQ }); if (!tom.isConnected) again();
}, 'nut-chinh');
const apDung = (plan, cuList) => { const b2 = safe(() => K.banViec(ctxNow()), null); if (b2) { toast(b2 + ': áp sau.'); return; }
const g = G(); safe(() => g.goHetManh()); const nvL = TT.game.state.run.nhanVat;
if (nvL.kinhMach.manh.length) { toast('Túi không đủ chỗ để tháo mảnh ra. Dọn túi rồi thử lại.'); return; }
for (const p of plan) safe(() => g.datManh(p)); const loi = Math.max(0, plan.length - TT.game.state.run.nhanVat.kinhMach.manh.length);
CFG.kmCu = cuList; saveCfg(); act('áp kinh mạch'); CTX_RUN = null; DATA_VER++;
const tin = 'Xếp xong ' + (KQ ? KQ.bo : '') + (KQ && KQ.ds.length ? ' · ' + KQ.ds.join(', ') : '') + (KQ && KQ.nghich ? ' · loại ' + KQ.nghich + ' món nghịch' : '') + (loi ? ' · ' + loi + ' mảnh không gắn được' : '');
toast('✓ ' + tin); safe(() => feed('🧘 ' + tin)); again(); };
runBtn.style.cssText += ';display:block;width:100%;min-height:48px;font-weight:700;' + F(16);
a.append(runBtn, say, tom, tuyChon);
if (Array.isArray(CFG.kmCu) && CFG.kmCu.length) a.append(row(btn('↶ Hoàn tác lần xếp trước', () => { const cuL = CFG.kmCu; CFG.kmCu = null; apDung(cuL, nv.kinhMach.manh.map((p) => ({ ...p }))); CFG.kmCu = null; saveCfg(); }, 'nut-phu')));
a.append(giaiThich('Mod chỉ dùng mảnh đang có (túi + đang gắn), trừ món bản mệnh. Tính trên bản sao, bấm Áp mới đổi, đổi bằng đúng nút tháo / gắn mảnh của game.'));
},
tim(a, ctx, again) {
const nam = ctx.run.nam; const W = C('world/faction'); CFG.quanTam = CFG.quanTam || {};
const PHAI = { dan: 'đan', am: 'nhạc', kiem: 'kiếm', khi: 'khí', phu: 'phù', tran: 'trận', phat: 'phật', ngu_thu: 'ngự thú', khoi_loi: 'khôi lỗi', the: 'thể', ma: 'ma', thi: 'thi', doc: 'độc cổ', hop_hoan: 'hợp hoan', quy: 'quỷ', hoa_phap: 'hỏa', loi_phap: 'lôi', bang_phap: 'băng', am_sat: 'ám sát' };
const HE = { kim: 'Kim', moc: 'Mộc', thuy: 'Thủy', hoa: 'Hỏa', tho: 'Thổ', loi: 'Lôi', bang: 'Băng', phong: 'Phong', am: 'Ám', quang: 'Quang' };
const qt = (key, ten, slot, kind, nam0) => { const on = !!CFG.quanTam[key]; return btn(on ? '⭐ Đang quan tâm' : '☆ Quan tâm', () => { if (on) delete CFG.quanTam[key]; else CFG.quanTam[key] = { ten, slot, kind, nam: nam0 ?? null }; saveCfg(); act('quan tâm ' + key); cdChay('kiem', runChecks); again(); }, on ? 'nut-phu' : 'nut-nho'); };
const ks = [];
a.append(section('tim_tiem', '🏪 Tìm đồ trong tiệm', (b) => tiemSection(b, ctx, again), false, 'Tên món, loại, ✦ hợp linh căn · giá · nơi bán gần nhất'));
a.append(section('tim_bc', '🌀 Tìm bí cảnh', (b) => bcSection(b, ctx, again), false, 'Cảnh giới vào được, khi nào mở, Triều Khư'));
a.append(section('tim_lk', '🌬 Tìm chỗ linh khí', (b) => lkSection(b, ctx, again), false, 'Chỗ bế quan tu luyện nhanh nhất quanh đây'));
a.append(section('tim_tm', '🏯 Tìm tông môn', (b) => {
const td = new Map(); for (const e of ctx.run.theGioi?.dangDien || []) if (e.id === 'world.tong_mon_tuyen_do' && e.slot) td.set(e.slot, e);
const rows = []; for (const sl of ctx.world.slots || []) { const inf = safe(() => (ctx.world.info(sl.id).diaDanh?.loai === 'tong_mon' ? W.sectInfo(ctx, sl.id) : null), null); const p = inf?.place; if (!p || (p.an && !CFG.heLo)) continue;
rows.push({ slot: sl.id, ten: p.ten, phai: PHAI[p.phai] || p.phai || '', he: (p.he || []).map((h) => HE[h] || h), ma: inf.evil || p.chinh_ma === 'ma', ty: travelY(ctx, sl.id), td: td.get(sl.id), qg: tenQuoc(ctx, sl.id), tang: ({ dai_tong_mon: 'Đại tông', tong_mon: 'Tông môn', mon_phai: 'Tiểu môn' })[p.tang] || '' }); }
const q = input('🔍 Tên, phái (kiếm, thể, hợp hoan…), hệ (hỏa, mộc…)', lsGet('timTm', '')); const list = el('div', 'display:grid;gap:5px'); list.className = 'htt-list2';
const ve = () => { lsSet('timTm', q.value); list.replaceChildren(); const t = norm(q.value);
const kq = rows.filter((r) => !t || khopTen(r.ten + ' ' + r.phai + ' ' + r.he.join(' ') + ' ' + r.qg + ' ' + r.tang + (r.ma ? ' ma tà' : ' chính'), t)).sort((x, y) => (!!y.td - !!x.td) || ((x.ty ?? 1e9) - (y.ty ?? 1e9)));
for (const r of kq.slice(0, 25)) { const c = card(r.ten + (r.tang ? ' · ' + r.tang : ''), (r.qg ? r.qg + ' · ' : '') + 'Phái ' + r.phai + ' · hệ ' + (r.he.join(', ') || '?') + ' · ' + (r.ma ? 'tà' : 'chính') + (r.ty !== null ? ' · ' + diMat(r.ty) : '') + (r.td ? '\n🟢 Đang tuyển đồ tới năm ' + Math.floor(r.td.denNam) + ' (còn ' + yrs(r.td.denNam - nam) + ')' : ''), r.td ? 'xanh' : null, goBtn(ctx, r.slot));
c.append(row(qt('tm|' + r.slot, 'Tông môn ' + r.ten, r.slot, 'tm', r.td ? r.td.tuNam : null))); list.append(c); }
if (!kq.length) list.append(el('div', S.sub, 'Không thấy tông môn nào khớp.')); if (kq.length > 25) list.append(el('div', S.sub, '… còn ' + (kq.length - 25) + ', gõ thêm để lọc.')); };
q.addEventListener('input', () => { clearTimeout(q._t); q._t = setTimeout(ve, 200); }); b.append(q, list); ve();
b.append(el('div', S.sub, 'Viền xanh: đang mở kỳ tuyển đồ. Phàm nhân / Luyện Khí tới đúng kỳ để thi vào.' + (CFG.heLo ? '' : ' Tông môn ẩn chỉ hiện khi bật Hé lộ.')));
}, !ks.length, rowsCount()));
function rowsCount() { return 'Lọc theo phái, hệ, chính / tà, kỳ tuyển đồ'; }
},
bc(a, ctx, again) {
safe(() => nhacDau(a, ctx, 'bc'));
if (inTrip()) { tripView(a, ctx, again); safe(() => { const w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT); for (let t = w.nextNode(); t; t = w.nextNode()) if (/[\ue000-\uf8ff]/.test(t.nodeValue)) t.nodeValue = t.nodeValue.replace(/[\ue000-\uf8ff]/g, ''); }); }
a.append(section('bc_ds', '🗺 Bí cảnh đã biết', (b) => bcSection(b, ctx, again), !inTrip(), 'Cảnh giới vào được, khi nào mở, Triều Khư, đi tới'));
},
tui(a, ctx, again) {
const nv = ctx.run.nhanVat; const ct = ctx.content; const tui = nv.tuiDo || {};
const xep = (id) => xepTui(ctx, id); const TD = boTienDo(ctx);
const N = { giu: [], ban: [], rac: [] }; for (const [id, n] of Object.entries(tui)) { if (!(n > 0)) continue; const r = xep(id); if (r) N[r[0]].push({ id, n, ly: r[1], it: ct.items.get(id) }); }
for (const k of Object.keys(N)) N[k].sort((x, y) => (y.it.gia || 0) * y.n - (x.it.gia || 0) * x.n);
const tong = (L) => L.reduce((t, x) => t + (x.it.gia || 0) * x.n, 0);
a.append(el('div', S.sub, Object.values(N).reduce((t, L) => t + L.length, 0) + ' loại đồ · bảng 💰 Bán bên dưới lọc giống Bán nhanh của game.'));
const hangMon = (x) => { const r = el('div', 'display:flex;gap:6px;align-items:center;padding:3px 0;border-top:1px solid var(--vien-hud,#cbbd9f)'); const ic = safe(() => icon(x.id, 26), null); if (ic) r.append(ic);
const t = el('div', 'flex:1;min-width:0;display:grid'); t.append(el('span', F(13), x.it.ten + ' ×' + x.n + ' · ' + (PHAM[x.it.pham_cap] || '')), el('span', S.sub, x.ly + (x.it.gia ? ' · giá gốc ' + num(x.it.gia) : ''))); const bt = boTag(ctx, x.id, TD); if (bt) t.lastChild.append(bt); r.append(t); return r; };
for (const [k, ten, mo] of [['rac', '🔴 Rác (' + N.rac.length + ')', 'Dưới cảnh giới, phẩm thấp · giá gốc ~' + num(tong(N.rac))], ['ban', '🟡 Bán được (' + N.ban.length + ')', 'Không cần cho cảnh giới hiện tại · giá gốc ~' + num(tong(N.ban))], ['giu', '🟢 Giữ (' + N.giu.length + ')', 'Đang dùng / sắp dùng']])
a.append(fold('tui_' + k, ten, mo, (b) => { const L = N[k]; if (!L.length) { b.append(el('div', S.sub, 'Không có.')); return; } for (const x of L.slice(0, 60)) b.append(hangMon(x)); if (L.length > 60) b.append(el('div', S.sub, '… còn ' + (L.length - 60) + ' loại.')); }));
a.append(nhomT('💰 Bán (giống Bán nhanh của game)'), banBang(ctx));
const tk = ctx.run.nam + '|' + ctx.run.viTri + '|' + (SHOP.idx ? SHOP.idx.size : 0); if (!TIEM_C || TIEM_C.k !== tk) TIEM_C = { k: tk, v: safe(() => (SHOP.idx ? [...SHOP.idx.values()].flat() : []).map((x) => ({ ...x, y: travelY(ctx, x.slot) })).filter((x) => x.y !== null && !x.rong).sort((p, q) => p.y - q.y)[0], null) }; const tiem = TIEM_C.v;
if (tiem) a.append(line('🏪 Tiệm gần nhất: ' + tiem.ten + ' · ' + placeName(ctx, tiem.slot) + ' · ' + diMat(tiem.y), goBtn(ctx, tiem.slot)));
},
/*@HET v_tui*/
/*@CUOI_VIEWS*/
};
function itemCard(ctx, it) {
const srcs = srcMap(ctx).get(it.id) || []; const kinds = [...new Set(srcs.map((s) => SOURCE_LABEL[s.kind] || s.kind))];
const c = card(it.ten, (PHAM[it.pham_cap] || '') + ' · ' + loaiName(it.loai) + (it.he ? ' · ' + it.he.join(', ') : '') + (it.gia ? ' · giá ' + it.gia : ''), null, null, icon(it.id, 30));
if (it.mo_ta) c.append(el('div', S.sub, it.mo_ta));
c.append(el('div', S.txt, 'Nguồn: ' + (kinds.join(', ') || 'chưa rõ') + (srcs.length ? ' (' + srcs.length + ' nơi)' : '')));
const on = CFG.watch.includes(it.id);
if (on) c.append(el('div', S.sub, 'Đang canh 🐾'));
return c;
}
function enemyCard(ctx, en) {
const drops = (en.roi || []).map((r) => r.roi_quy || r.item || r.vat).filter((x) => typeof x === 'string').map((id) => itemName(ctx, id));
return card(en.ten, realmName(en.canh_gioi || 0, en.tieu_canh_gioi || 0) + (drops.length ? ' · rơi hiếm: ' + drops.join(', ') : ''));
}
function placeCard(ctx, slot) {
const info = safe(() => ctx.world.info(slot), {}); const ty = travelY(ctx, slot);
const c = card(placeName(ctx, slot), [info?.diaDanh?.loai, info?.quocGia, explored(ctx, slot) ? 'đã khám phá' : 'chưa khám phá', ty !== null ? diMat(ty) : ''].filter(Boolean).join(' · '));
const here = buildHen(ctx).filter((e) => e.slot === slot && (e.biet || CFG.heLo)).slice(0, 4); for (const e of here) c.append(el('div', S.sub, '· ' + e.ten + ' · còn ' + yrs(e.hen - ctx.run.nam)));
const g = goBtn(ctx, slot); if (g) c.append(row(g)); return c;
}
const watchSig = () => seedKey() + '|' + (CFG.heLo ? 1 : 0) + '|' + CFG.watch.join(',');
const SIZE = { s: 360, m: 430, l: 600 };
const WIN = {
el: null,
isOpen() { return !!this.el; },
close() { hideTip(); if (this.el) { const r = this.el.querySelector('.htt-root'); if (r && r._save) safe(r._save); this.el.remove(); this.el = null; } if (FAB) { FAB.style.opacity = ''; safe(() => FAB._wake()); } },
open(tab) {
this.close(); ensureCss(); if (tab && OLD_TAB[tab]) { CFG.nhom = OLD_TAB[tab][0]; CFG.sub['g_' + CFG.nhom] = OLD_TAB[tab][1]; saveCfg(); }
const vw = window.innerWidth; const vh = window.innerHeight;
const dinhGame = () => { let b = 0; for (const e of document.querySelectorAll('button')) { if (e.closest('.htt-win')) continue; const r = e.getBoundingClientRect(); if (r.top >= 0 && r.top < 40 && r.height > 0 && r.left > window.innerWidth * 0.3) b = Math.max(b, r.bottom); } return Math.round((b || 60) + 8); };
const dims = () => { const vw2 = window.innerWidth; const vh2 = window.innerHeight; return [Math.min(vw2 - 12, SIZE[CFG.size] || SIZE.m), Math.min(vh2 - 24, Math.max(Math.min(380, vh2 - 24), Math.round(vh2 * (CFG.size === 'l' ? 0.86 : 0.8))))]; };
let [w, h] = dims();
const dock = !CFG.winPos && thietBi() === 'pc'; let p = CFG.winPos || { x: Math.round((vw - w) / 2), y: 12 };
if (dock) { const top = dinhGame(); h = Math.max(380, Math.min(h, vh - top - 90)); p = { x: vw - w - 10, y: top }; }
const box = el('div', 'position:fixed;z-index:2147482000;width:' + w + 'px;height:' + h + 'px;display:flex;flex-direction:column;'
+ 'background:' + (CFG.nen === 'trong' ? 'rgba(240,233,214,.9)' : 'var(--giay,#f3ead6)') + ';border:1px solid var(--vien-muc,#6b5a45);border-radius:8px;box-shadow:0 6px 22px rgba(0,0,0,.3);overflow:hidden;font-family:"Noto Serif","Times New Roman",serif;color:var(--muc);transition:width .2s,height .2s');
box.className = 'htt-win';
const place = (x, y) => { const nx = Math.min(Math.max(0, x), window.innerWidth - w); const ny = Math.min(Math.max(0, y), Math.max(0, window.innerHeight - h)); box.style.left = nx + 'px'; box.style.top = ny + 'px'; return { x: nx, y: ny }; };
place(p.x, p.y);
const head = el('div', 'flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:6px 8px;border-bottom:1px solid var(--vien-hud,#cbbd9f);cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;background:var(--nen-hud,#efe6d2)');
head.append(el('span', 'flex:0 0 26px;height:26px;border-radius:50%;background:#a8322a url("' + FAB_CAT + '") center/cover;box-shadow:0 0 0 1.5px var(--vien-muc,#6b5a45),0 0 0 3px var(--giay,#f3ead6)'),
el('span', 'flex:1;min-width:0;font-weight:700;color:var(--chu-do,#a31d1d);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;' + F(15), NAME), (() => { const hb = el('button', 'display:none;flex:0 0 auto;border:0;border-radius:11px;padding:2px 9px;background:#a8322a;color:#fff;font-weight:700;cursor:pointer;touch-action:manipulation;' + F(12)); hb.type = 'button';
const ve = () => { const fl = CNV.flash && Date.now() - CNV.flash < 6500; const kh = CFG.cnCho && CFG.cnCho.khan && cnLon(CFG.cnCho.ver, VER);
const mo = !fl && !kh && cnNhan(); hb.classList.toggle('htt-cn-nhan', mo); hb.style.display = fl || kh || mo ? 'inline-block' : 'none'; if (mo) { hb.textContent = '⬆ ' + String(CNV.moi.ver).replace(/\.0$/, ''); hb.style.padding = '2px 7px'; hb.style.background = ''; hb.style.color = '#fff'; hb.style.boxShadow = ''; hb.title = 'Có bản mới, chạm để xem'; } else if (fl) { hb.style.padding = ''; hb.textContent = '✨ Đã lên ' + VER; hb.style.background = 'linear-gradient(90deg,#c9971a,#f3d26b,#c9971a)'; hb.style.color = '#3a2a05'; hb.style.boxShadow = '0 0 8px #e8b93a'; hb.title = 'Chạm xem có gì mới'; }
else if (kh) { hb.textContent = '🔧 Có bản vá, mở lại game'; hb.style.background = '#a8322a'; hb.style.color = '#fff'; hb.style.boxShadow = ''; hb.title = CFG.cnCho.khan; } };
hb.addEventListener('pointerdown', (e) => e.stopPropagation()); hb.onclick = async (e) => { e.stopPropagation(); if (hb.classList.contains('htt-cn-nhan')) { cnXo(hb); return; } if (CNV.flash) { const c = safe(() => cnApi().co(), null) || {}; coGiMoi(c.toi === VER ? c : { moi: MOI_BAN_44 }); return; } if (CFG.cnCho && CFG.cnCho.khan && await hoiChac('Mở lại game?', '🔧 ' + CFG.cnCho.khan)) location.reload(); };
ve(); CNV.ve.push(() => { if (hb.isConnected) ve(); }); return hb; })(), (() => { const pb = el('button', 'display:none;flex:0 0 auto;border:1px solid var(--vien-muc,#6b5a45);border-radius:12px;padding:2px 8px;background:var(--giay,#f3ead8);' + F(12.5)); pb.type = 'button';
const ve2 = () => { const L = safe(() => phuTT(ctxNow()), []) || []; pb.style.display = L.length ? 'inline-block' : 'none'; if (L.length) { pb.textContent = '🌀 ' + L.reduce((t, x) => t + x.n, 0); pb.title = 'Truyền tống phù: ' + L.map((x) => x.ten + ' ×' + x.n).join(', '); } };
pb.addEventListener('pointerdown', (e) => e.stopPropagation()); pb.onclick = (e) => { e.stopPropagation(); const ctx = ctxNow(); const L = safe(() => phuTT(ctx), []) || []; if (!L.length) return ve2(); if (L.length === 1) dungPhuTT(ctx, L[0]); else { for (const l of [...LIVE]) safe(() => l.open && l.open('th', 'qd')); } };
ve2(); WIN._ve2 = ve2; return pb; })(), (() => { const gon = safe(() => matchMedia('(pointer:coarse)').matches, false) || window.innerWidth < 600;
const hl = el('button', ''); hl.type = 'button'; hl.className = 'htt-hl-gat';
const ve3 = () => { const on = !!CFG.heLo; hl.textContent = gon ? '🔮 ' + (on ? 'Bật' : 'Tắt') : '🔮 Hé lộ ' + (on ? '● Bật' : '○ Tắt'); hl.setAttribute('aria-pressed', on ? 'true' : 'false'); hl.title = on ? 'Đang hiện cả thứ game giấu (sự kiện, dị bảo, bí cảnh). Chạm để tắt.' : 'Chỉ hiện thứ nhân vật đã biết. Chạm để bật Hé lộ.';
hl.style.cssText = 'flex:0 0 auto;margin:' + (gon ? '0 12px 0 2px' : '0 14px 0 6px') + ';min-height:' + (gon ? '32px' : '28px') + ';padding:' + (gon ? '2px 9px' : '2px 11px') + ';border-radius:14px;font-weight:700;white-space:nowrap;touch-action:manipulation;' + F(12.5) + (on ? ';background:#6a3d8a;color:#fff;border:1px solid #6a3d8a' : ';background:transparent;color:var(--muc);border:1px solid var(--vien-muc,#6b5a45)'); };
hl.addEventListener('pointerdown', (e) => e.stopPropagation()); hl.onclick = (e) => { e.stopPropagation(); datHeLo(!CFG.heLo); act('hé lộ (tiêu đề) ' + CFG.heLo); ve3(); safe(rebuildAll); toast(CFG.heLo ? '🔮 Hé lộ Bật: hiện cả sự kiện, dị bảo, bí cảnh game giấu và lợi hại từng lựa chọn.' : '🔮 Hé lộ Tắt: chỉ hiện thứ nhân vật đã biết.'); };    ve3(); return hl; })(), el('span', S.sub + ';flex:0 0 auto', '⠿'));
const gy = null;
const x = btn('✕', () => WIN.close(), 'nut-nho'); x.style.padding = '4px 11px'; x.setAttribute('aria-label', 'Đóng mod'); head.append(x);
const body = el('div', 'flex:1 1 auto;min-width:0;min-height:0;overflow-y:auto;overflow-x:hidden;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;scroll-behavior:auto' + (CFG.nen === 'trong' ? ';background:rgba(240,233,214,.55)' : '')); body.className = 'htt-body'; body.addEventListener('scroll', hideTip, { passive: true });
const side = CFG.boCuc === 'trai' && w >= 380; const foot = el('div', side ? 'flex:0 0 78px;overflow-y:auto;border-right:1px solid var(--vien-hud,#cbbd9f)' : 'flex:0 0 auto');
let d = null; let cham0 = 0, chamXY = null;
const veGiua = () => { if (Date.now() - (WIN._giua || 0) < 600) return; WIN._giua = Date.now(); CFG.winPos = null; saveCfg(); act('khung về giữa'); WIN.open(); };
head.addEventListener('dblclick', (e) => { if (!e.target.closest('button')) veGiua(); });
head.addEventListener('pointerup', (e) => { if (e.target.closest('button')) return; const t = Date.now(); const xy = [e.clientX, e.clientY];
if (t - cham0 < 350 && chamXY && Math.abs(xy[0] - chamXY[0]) < 24 && Math.abs(xy[1] - chamXY[1]) < 24) { cham0 = 0; veGiua(); return; } cham0 = t; chamXY = xy; });
head.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; d = { x: e.clientX, y: e.clientY, bx: box.offsetLeft, by: box.offsetTop }; safe(() => head.setPointerCapture(e.pointerId)); head.style.cursor = 'grabbing'; });
head.addEventListener('pointermove', (e) => { if (!d) return; CFG.winPos = place(d.bx + e.clientX - d.x, d.by + e.clientY - d.y); });
const end = () => { if (d) { d = null; head.style.cursor = 'grab'; saveCfg(); } };
head.addEventListener('pointerup', end); head.addEventListener('pointercancel', end);
if (side) { const mid = el('div', 'flex:1 1 auto;display:flex;min-height:0'); mid.append(foot, body); box.append(head, mid); } else box.append(head, body, foot);
document.body.append(box); this.el = box; if (FAB) { FAB.style.opacity = '.5'; safe(() => FAB._wake()); }
render(body, foot); if (side) { const n = foot.querySelector('.htt-nav'); if (n) { n.style.borderTop = '0'; n.style.height = '100%'; n.style.alignContent = 'start'; } }
const keep = () => { if (WIN.el !== box) return; [w, h] = dims(); if (dock && !CFG.winPos) { const top = dinhGame(); h = Math.max(380, Math.min(h, window.innerHeight - top - 90)); box.style.left = (window.innerWidth - w - 10) + 'px'; box.style.top = top + 'px'; box.style.width = w + 'px'; box.style.height = h + 'px'; return; } box.style.width = w + 'px'; box.style.height = h + 'px'; place(box.offsetLeft, box.offsetTop); }; box._keep = keep;
},
toggle(tab) { if (this.isOpen()) this.close(); else this.open(tab); },
};
document.addEventListener('keydown', (e) => { if (!WIN.el || e.ctrlKey || e.metaKey || e.altKey || !safe(() => WIN.el.matches(':hover'), false)) return;
const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return; const k = e.key.toLowerCase();
const gs = GROUPS.filter((g) => g.items.some((it) => itemShown(it, ctxNow()))); let g = null, it = null;
if (k === 'escape') { e.preventDefault(); e.stopPropagation(); WIN.close(); return; }
if (/^[1-5]$/.test(k) && gs[+k - 1]) { g = gs[+k - 1].k; it = CFG.sub['g_' + g] || null; }
else if (k === 'q' || k === 'e') { const gr = gs.find((x) => x.k === CFG.nhom) || gs[0]; const its = gr.items.filter((x) => itemShown(x, ctxNow())); const i = Math.max(0, its.findIndex((x) => x.k === CFG.sub['g_' + gr.k]));
g = gr.k; it = its[(i + (k === 'e' ? 1 : its.length - 1)) % its.length].k; }
if (!g) return; e.preventDefault(); e.stopPropagation(); act('phím ' + k); for (const l of [...LIVE]) safe(() => l.open && l.open(g, it)); }, true);
const keepWin = () => { if (WIN.el && WIN.el._keep) safe(WIN.el._keep); };
window.addEventListener('resize', keepWin); window.addEventListener('orientationchange', () => setTimeout(keepWin, 300)); if (window.visualViewport) window.visualViewport.addEventListener('resize', keepWin);
document.addEventListener('pointerdown', (e) => {
if (!CFG.an || !WIN.el || !e.isTrusted || e.pointerType === 'mouse') return; const t = e.target;
if (WIN.el.contains(t) || (FAB && FAB.contains(t)) || (TIP && TIP.contains(t))) return;
if (t.closest && t.closest('.ui-modal-backdrop,.ui-modal,[role="dialog"]')) return;
act('chạm ngoài: thu khung'); WIN.close();
}, true);
const PHIM_GAME = new Set(['k', 'i', 'j', 't', 'n', 'p', 'm', 'c', 'g', 'b', 'd', 'o', 'h', 'v', 'a', 'e', 'r', 'u', 'l', 'x', 'enter', ' ', 'escape', 'tab', 'delete', 'backspace', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'home', 'end']);
let GAN_PHIM = null;
window.addEventListener('keydown', (e) => {
if (GAN_PHIM) { const k = String(e.key).toLowerCase(); e.preventDefault(); e.stopPropagation();
if (k === 'escape') { GAN_PHIM(null); return; }
if (e.ctrlKey || e.altKey || e.metaKey || k.length !== 1 || PHIM_GAME.has(k)) { toast('Phím "' + e.key + '" game đang dùng hoặc không hợp lệ. Chọn phím chữ / số khác.'); return; }
GAN_PHIM(k); return; }
if (!CFG.phim || e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
const t = e.target; if (t && (t.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(t.tagName))) return;
if (String(e.key).toLowerCase() !== CFG.phim) return;
if (['q', 'e'].includes(CFG.phim) && safe(() => !!TT.state().run?.tran, false)) return;
if (document.querySelector('.ui-modal-backdrop')) return;
e.preventDefault(); act('phím tắt'); safe(() => WIN.toggle());
});
let FAB = null; let UNREAD = 0;
const FAB_CAT = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="#a8322a"/><circle cx="24" cy="24" r="21.8" fill="none" stroke="#f4ecd8" stroke-width="2.4"/><path d="M33.5 26 Q35.5 17 39.5 14.5 Q42.6 13.4 42.4 16.8 Q41.6 21 38 27Z" fill="#f6efdc" stroke="#2b2b2b" stroke-width="1"/><path d="M39 15.2 q1.2 -.8 2.4 .2 M38.2 17.4 q1.4 -.6 2.6 .4" stroke="#2b2b2b" stroke-width=".5" fill="none"/><path d="M11.5 15 L13.2 6.5 L19.6 12.2 Q23.4 11.3 27.2 12.2 L33.6 6.5 L35.3 15 Q38.5 20 37.4 26 Q36 34 23.4 35 Q10.8 34 9.4 26 Q8.4 20 11.5 15Z" fill="#f6efdc" stroke="#2b2b2b" stroke-width="1.1" stroke-linejoin="round"/><path d="M14 9.4 L15 13.8 L17.9 12.1Z M32.8 9.4 L31.8 13.8 L28.9 12.1Z" fill="#e79aa0"/><path d="M12 16 Q15.5 13.4 18 16.8 Q15 17.6 12.6 20Z" fill="#2b2b2b" opacity=".85"/><path d="M29.4 13.2 Q33.6 12.8 35 17 Q32 16.2 29.8 15.8Z" fill="#d98a3a"/><path d="M14.2 18.6 Q17.4 16.8 20.2 18.4 Q18.2 19.2 16.4 20.6 Q15 21.6 13.8 23.2 Q13.6 20.6 14.2 18.6Z M32.6 18.6 Q29.4 16.8 26.6 18.4 Q28.6 19.2 30.4 20.6 Q31.8 21.6 33 23.2 Q33.2 20.6 32.6 18.6Z" fill="#9a9488"/><path d="M15.4 24.2 Q18.2 21 21 24.2 M25.8 24.2 Q28.6 21 31.4 24.2" fill="none" stroke="#2b2b2b" stroke-width="1.7" stroke-linecap="round"/><ellipse cx="14" cy="27.6" rx="2.1" ry="1.3" fill="#e79aa0" opacity=".85"/><ellipse cx="32.8" cy="27.6" rx="2.1" ry="1.3" fill="#e79aa0" opacity=".85"/><path d="M22.3 26.9 H24.5 L23.4 28.1Z" fill="#e2848c"/><path d="M20.2 28.6 Q21.8 31.2 23.4 28.4 Q25 31.2 26.6 28.6" fill="#c8434e" stroke="#5a2a2a" stroke-width=".6" stroke-linejoin="round"/><path d="M7.6 25.6 L13 26.4 M8 28.4 L13 28 M39.2 25.8 L34 26.6" stroke="#6b6558" stroke-width=".8" stroke-linecap="round"/><rect x="11.5" y="33.2" width="23.5" height="4.2" rx="1" fill="#f3e6c2" stroke="#7a5a2e" stroke-width=".6"/><rect x="9.8" y="32.4" width="2.6" height="5.8" rx="1" fill="#5a3a22"/><rect x="34.2" y="32.4" width="2.6" height="5.8" rx="1" fill="#5a3a22"/><circle cx="23.3" cy="35.3" r="1.3" fill="#b8322a"/><path d="M20.8 37.6 Q21.8 42.4 23.4 44 Q25 42.4 26 37.6Z" fill="#fbf6e8" stroke="#cfc4a6" stroke-width=".4"/></svg>');
let FAB_RS = null; let FAB_T = null;
const fabTouch = () => safe(() => matchMedia('(pointer:coarse)').matches, false);
const openLuyenChe = () => { WIN.close(); setTimeout(() => { act('mở luyện chế');
const ok = safe(() => { const gm = TT.game; if (typeof gm.luyenChe !== 'function') return false; gm.luyenChe(); return true; }, false);
setTimeout(() => { if (!document.querySelector('.luyen-che')) { if (!WIN.el) WIN.open(); } if (!document.querySelector('.luyen-che')) toast('Game chưa cho mở Luyện chế lúc này (đang có sự kiện, đang trong trận, hoặc chưa có đồ nghề / chỗ luyện). Xong việc rồi bấm lại, hoặc nhấn phím L.'); }, 450);
if (!ok) { const b = [...document.querySelectorAll('button')].find((x) => /^Luyện chế/.test((x.textContent || '').trim()) && !x.closest('.htt-win')); if (b && !b.disabled) b.click(); else { WIN.open(); toast('Mở Luyện chế của game (phím L) để chế.'); } } }, 60); };
function mountFab() {
if (FAB) { FAB.remove(); FAB = null; }
if (FAB_RS) { window.removeEventListener('resize', FAB_RS); FAB_RS = null; }
if (!CFG.fab || !document.body) return;
const S0 = Math.round(42 * (Number(CFG.fabCo) || 1));
const b = el('button', 'position:fixed;left:0;top:0;z-index:2147482100;width:' + S0 + 'px;height:' + S0 + 'px;border-radius:50%;padding:0;border:0;'
+ 'background:#a8322a url("' + FAB_CAT + '") center/cover no-repeat;color:transparent;font-size:1px;box-shadow:0 0 0 1.5px #3a2a1c,0 2px 6px rgba(0,0,0,.45);'
+ 'touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;cursor:grab;will-change:transform;transition:opacity .2s', '護');
const dot = el('span', 'position:absolute;top:-6px;right:-6px;min-width:19px;height:19px;padding:0 4px;box-sizing:border-box;border-radius:10px;background:#c0221a;color:#fff;font:700 12px/19px Georgia,serif;text-align:center;box-shadow:0 0 0 1.5px #f4ecd8,0 1px 3px rgba(0,0,0,.5);display:none;pointer-events:none;z-index:2');
b.append(dot); b._dot = dot;
if (!document.getElementById('htt-fab-css')) { const st0 = document.createElement('style'); st0.id = 'htt-fab-css'; st0.textContent = '@keyframes htt-nghich-thien{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.htt-fab-vien{animation:none!important}}'; document.head.append(st0); }
const vien = el('span', 'position:absolute;inset:-4.5px;border-radius:50%;padding:3.5px;box-sizing:border-box;pointer-events:none;opacity:.92;background:conic-gradient(rgba(255,110,110,.9),rgba(255,196,80,.9),rgba(130,214,100,.9),rgba(90,184,236,.9),rgba(150,120,255,.9),rgba(255,110,205,.9),rgba(255,110,110,.9));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);animation:htt-nghich-thien 8s linear infinite;will-change:transform');
vien.className = 'htt-fab-vien'; b.append(vien);
const cdot = el('span', 'position:absolute;bottom:-3px;left:-3px;width:10px;height:10px;border-radius:50%;background:#3d8a4a;box-shadow:0 0 0 1.5px #f4ecd8;display:none;pointer-events:none'); cdot.title = 'Đã tải sẵn bản mới'; b.append(cdot); b._cn = cdot; setTimeout(() => safe(cnDotVe), 0);
b.type = 'button'; b.title = NAME + (CFG.phim ? ' (phím ' + String(CFG.phim).toUpperCase() + ')' : ''); b.setAttribute('aria-label', NAME);
const clamp = (p) => ({ x: Math.min(Math.max(2, p.x), window.innerWidth - S0 - 2), y: Math.min(Math.max(2, p.y), window.innerHeight - S0 - 2) });
let pos = clamp(CFG.fabPos || { x: window.innerWidth - S0 - 10, y: Math.round(window.innerHeight * 0.55) });
const paint = () => { safe(() => { vien.style.animationPlayState = cheDoNhe() ? 'paused' : 'running'; }); b.style.transform = 'translate3d(' + pos.x + 'px,' + pos.y + 'px,0)'; b.style.opacity = WIN.el ? '.6' : ''; b.style.zIndex = WIN.el ? '2147481900' : '2147482100';
clearTimeout(FAB_T); if (fabTouch() && !WIN.el) FAB_T = setTimeout(() => { if (FAB === b && !WIN.el) b.style.opacity = '.4'; }, 5000); };
b._wake = paint;
let st = null;
b.addEventListener('pointerdown', (e) => { b.style.opacity = WIN.el ? '.6' : ''; clearTimeout(FAB_T); st = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, drag: false }; safe(() => b.setPointerCapture(e.pointerId)); e.preventDefault(); });
b.addEventListener('pointermove', (e) => {
if (!st) return; const dx = e.clientX - st.x; const dy = e.clientY - st.y;
if (!st.drag && Math.hypot(dx, dy) > 8) { st.drag = true; b.style.cursor = 'grabbing'; }
if (st.drag) { pos = clamp({ x: st.px + dx, y: st.py + dy }); paint(); }
});
const up = () => {
if (!st) return; const drag = st.drag; st = null; b.style.cursor = 'grab';
if (drag) { CFG.fabPos = pos; saveCfg(); paint(); return; }
const tins = !WIN.el && CFG.bao !== 'tat' ? notiList().filter((x) => notiShow(x) && !x.seen && (x.lv === 'do' || CFG.bao === 'tat_ca')) : []; const coTin = tins.length > 0;
if (coTin) { const o = tins.length === 1 && tins[0].open; if (o) { CFG.nhom = o[0]; CFG.sub['g_' + o[0]] = o[1]; } else { CFG.nhom = 'td'; CFG.sub['g_td'] = 'hop'; } saveCfg(); }
safe(() => WIN.toggle(coTin ? null : shopOpts() ? 'dh' : null));
};
b.addEventListener('pointerup', up); b.addEventListener('pointercancel', () => { st = null; });
FAB_RS = () => { pos = clamp(pos); paint(); }; window.addEventListener('resize', FAB_RS);
paint(); document.body.append(b); FAB = b; autoBadge(); notiPaint();
}
function lookupUI(a, ctx, opts, after) {
a.append(el('div', S.sub, 'Gõ tên món, quái hoặc người muốn hỏi. Hỏi xong, câu trả lời ghi vào Nhật ký và đánh dấu trên bản đồ.'));
const q = input('🔍 Muốn hỏi về… (vd: kiếm, hổ, đan)', lsGet('dhq', '')); const res = el('div', 'display:grid;grid-template-columns:minmax(0,1fr);gap:5px');
const all = [].concat(
(opts.items || []).map((x) => ({ k: 'item', id: x.itemId, ten: itemName(ctx, x.itemId), loai: 'Món · ' + loaiName(x.kind), fee: x.fee })),
(opts.owned || []).map((x) => ({ k: 'owned', id: x.itemId, ten: itemName(ctx, x.itemId), loai: 'Đồ đang có (hỏi chỗ bán được giá)', fee: x.fee })),
(opts.enemies || []).map((x) => ({ k: 'enemy', id: x.id, ten: x.name, loai: 'Quái · ' + realmName(x.realm || 0, 0).replace(/ Sơ kỳ$/, ''), fee: x.fee })),
(opts.people || []).map((x) => ({ k: 'person', id: x.id, ten: x.name || x.ten || x.id, loai: 'Người', fee: x.fee })),
(opts.topics || []).map((x) => ({ k: 'topic', id: x.id, ten: x.name || x.id, loai: 'Chủ đề', fee: x.fee })));
const draw = () => {
lsSet('dhq', q.value); res.replaceChildren(); const nq = norm(q.value);
const score = (x) => { const t = norm(x.ten); return t.startsWith(nq) ? 0 : t.includes(nq) ? 1 : 2; };
const hit = all.filter((x) => !nq || khopTen(x.ten + ' ' + x.loai, nq)).sort((x, y) => score(x) - score(y)).slice(0, 30);
if (!hit.length) res.append(el('div', S.sub, 'Tiệm này không biết chuyện đó.'));
for (const x of hit) res.append(card(x.ten, x.loai + ' · phí ' + (x.fee ? num(x.fee) + ' linh thạch' : 'miễn phí'), null, btn('Hỏi', () => {
const r = safe(() => TT.game.shopLookup(x.k, x.id), 'lỗi'); toast(typeof r === 'string' && r ? r : 'Đã hỏi về ' + x.ten + '. Xem Nhật ký và bản đồ.'); if (after) after();
}, 'nut-chinh'), x.k === 'item' || x.k === 'owned' ? icon(x.id, 28) : null));
};
let qt = null; q.oninput = () => { clearTimeout(qt); qt = setTimeout(() => safe(draw), 200); }; a.append(q, res); draw();
}
let POP = null;
function popup(title, build) {
if (POP) POP.remove();
const wrap = el('div', 'position:fixed;left:50%;transform:translateX(-50%);bottom:max(12px,env(safe-area-inset-bottom));width:min(94vw,460px);max-height:72vh;z-index:2147482500;'
+ 'background:var(--giay,#f3ead6);border:2px solid var(--chu-do,#a31d1d);border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.4);display:flex;flex-direction:column;'
+ 'touch-action:pan-y;overscroll-behavior:contain;-webkit-text-size-adjust:100%');
const head = el('div', 'display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid var(--vien-muc)');
const pic = el('span', 'flex:0 0 26px;height:26px;border-radius:50%;background:#a8322a url("' + FAB_CAT + '") center/cover;border:1px solid #c8961e');
head.append(pic, el('span', 'flex:1;font-weight:700;color:var(--chu-do,#a31d1d);' + F(14), title), btn('Đóng', () => { wrap.remove(); POP = null; }, 'nut-nho'));
const body = el('div', 'overflow-y:auto;-webkit-overflow-scrolling:touch;padding:8px;display:grid;gap:6px');
wrap.addEventListener('touchmove', (e) => { if (e.touches && e.touches.length > 1) e.preventDefault(); e.stopPropagation(); }, { passive: false });
wrap.append(head, body); document.body.append(wrap); POP = wrap;
try { build(body); } catch (e) { note(e); body.append(el('div', S.sub, 'Lỗi: ' + (e.message || e))); }
}
const shopOpts = () => { const o = safe(() => TT.game.shopLookupOptions(), null) || {}; return ['topics', 'items', 'enemies', 'owned', 'people'].some((k) => (o[k] || []).length) ? o : null; };
let EYE = null;
let EYE2 = null;
function applyEye() {
if (!document.body) return;
const h = new Date().getHours(); const auto = CFG.demTuDong && (h >= 19 || h < 6);
const dem = Math.max(CFG.dem || 0, auto ? 2 : 0); const loc = Math.max(CFG.loc || 0, auto ? 2 : 0);
const mk = () => { const e = el('div', 'position:fixed;inset:0;pointer-events:none;z-index:2147483000;transition:background-color .4s,opacity .4s'); e.setAttribute('aria-hidden', 'true'); document.body.append(e); return e; };
if (loc) { if (!EYE) EYE = mk(); EYE.style.mixBlendMode = 'multiply'; EYE.style.backgroundColor = ['', 'rgb(255,228,206)', 'rgb(255,209,163)', 'rgb(255,193,132)'][loc]; }
else if (EYE) { EYE.remove(); EYE = null; }
if (dem) { if (!EYE2) EYE2 = mk(); EYE2.style.mixBlendMode = 'normal'; EYE2.style.backgroundColor = 'rgba(0,0,0,' + [0, 0.1, 0.2, 0.3][dem] + ')'; }
else if (EYE2) { EYE2.remove(); EYE2 = null; }
}
setInterval(() => { if (CFG.demTuDong) safe(applyEye); }, 10 * 60 * 1000);
function xuatLoi() {
const parts = Object.keys(NEEDS).map((k) => k + ': ' + (missing(k).length ? 'TẮT (' + missing(k).join(', ') + ')' : 'ổn'));
let txt = diagText(parts) + '\n\n=== MÁY ===\n' + navigator.userAgent + '\nMàn hình ' + window.innerWidth + '×' + window.innerHeight + ' · tỉ lệ ' + (window.devicePixelRatio || 1)
+ '\nBản game: ' + safe(() => TT.gameVersion, '?') + ' · Bản mod: ' + VER + '\n\n=== LỖI ĐÃ GHI ===\n' + safe(() => window.__HTT_CN.baoLoi(''), '') + '\n\n=== TỰ KIỂM ===\n' + parts.join('\n') + '\n\n=== PHẦN ĐANG TẮT ===\n' + (Object.entries(DISABLED).map(([k, v2]) => k + ': ' + v2).join('\n') || 'không') + '\n\n=== CÀI ĐẶT MOD ===\n' + safe(() => JSON.stringify(CFG), '');
if (CFG.loiKemSave !== false) txt += '\n\n=== FILE SAVE (nạp bằng Cấu hình → Nạp tiến trình) ===\n' + safe(() => TT.game.exportSave(), '(không lấy được)');
const d0 = new Date(); const p2 = (n) => String(n).padStart(2, '0'); const name = 'bao-loi-ho-tro-tan-thu-' + d0.getFullYear() + '-' + p2(d0.getMonth() + 1) + '-' + p2(d0.getDate()) + '-' + p2(d0.getHours()) + p2(d0.getMinutes()) + '.txt';
try { const u = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' })); const l = document.createElement('a'); l.href = u; l.download = name; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
act('xuất file báo lỗi'); toast('Đã tạo "' + name + '" (thư mục Tải về). Gửi vào nhóm Facebook hoặc Discord kèm 1 câu đang làm gì thì lỗi.'); }
catch (e) { safe(() => navigator.clipboard.writeText(txt)); toast('Máy không cho lưu file: đã chép nội dung, dán vào tin nhắn gửi nhóm.'); }
}
function diagText(parts) {
const run = runNow(); const nv = run?.nhanVat;
const cfg = { ...CFG, watch: CFG.watch.length + ' món', fabPos: undefined, winPos: undefined };
return ['=== Nhật ký ' + NAME + ' ' + VER + ' ===', 'Thời điểm: ' + new Date().toString(), 'Game: ' + safe(() => TT.gameVersion, '?') + ' · api ' + safe(() => TT.apiVersion, '?') + ' · ' + location.host,
'Thiết bị: ' + navigator.userAgent + ' · màn ' + window.innerWidth + 'x' + window.innerHeight,
'Mod đang nạp: ' + safe(() => (window.tuTienMods || []).map((m) => m.id + '@' + m.version).join(', '), ''),
'Kiếp: ' + (run ? 'năm ' + Math.floor(run.nam) + ' · cảnh giới ' + nv.canhGioi + '/' + nv.tieuCanhGioi + ' · độ khó ' + run.difficulty + ' · thế giới sống ' + ((run.contentEra ?? 0) >= 3) : 'chưa vào kiếp'),
'Tự kiểm: ' + (parts || []).join(' · '), 'Cài đặt: ' + JSON.stringify(cfg),
'--- Lỗi (' + ERR.length + ') ---', ...ERR.map((e) => e.t + ' [' + e.tab + '] ' + e.m + '\n    ' + e.st), '--- Thao tác gần đây ---', ...ACT, '--- Tin gần đây ---', ...FEED.slice(0, 15).map((f) => f.t)].join('\n');
}
const inTrip = () => !!safe(() => runNow()?.realmTrip, null);
const taiVe = (name, data, type) => { try { const bl = data instanceof Blob ? data : new Blob([data], { type: type || 'text/plain;charset=utf-8' }); const u = URL.createObjectURL(bl);
const l = document.createElement('a'); l.href = u; l.download = name; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); return true; } catch (e) { note(e); return false; } };
const DEV_BAM = ['20ed4ebde741bbde510520e4215367b6b18e0cc809a632a95e313a3a5236acf7', 'b42f7bdf20e728d2225bd95f018523a5dea9e9098876b004f61dd704a463b701']; let DEV_MO = false; let DEV_DEM = [];
async function devBam(s) { const te = new TextEncoder(); const k = await crypto.subtle.importKey('raw', te.encode(s), 'PBKDF2', false, ['deriveBits']); const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: te.encode('htt-dev-4.6.5'), iterations: 200000, hash: 'SHA-256' }, k, 256); return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join(''); }
function devGo() { const n = Date.now(); DEV_DEM = DEV_DEM.filter((t) => n - t < 3000); DEV_DEM.push(n); if (DEV_DEM.length < 5 || DEV_MO) return; DEV_DEM = []; devHoi(); }
function devHoi() {
if (document.querySelector('.htt-devhoi')) return;
const nen = el('div', 'position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.45);display:grid;place-items:center;padding:16px'); nen.className = 'htt-devhoi';
const hop = el('div', 'background:var(--giay,#f3ead6);color:var(--muc,#2b2b2b);border:1.5px solid #3a2a1c;border-radius:10px;padding:14px;width:min(320px,100%);display:grid;gap:10px;font-family:inherit');
const o = el('input', 'font-size:16px;padding:8px 10px;border:1px solid #8a7a66;border-radius:6px;background:#fffdf6;color:#2b2b2b'); o.type = 'password'; o.autocomplete = 'off'; o.placeholder = 'Mật khẩu';
const dong = () => nen.remove();
const thu = async () => { let ok = false; try { ok = DEV_BAM.includes(await devBam(o.value)); } catch (e) { ok = false; } if (!ok) { toast('Sai mật khẩu.'); o.value = ''; o.focus(); return; } DEV_MO = true; dong(); act('mở mục người làm mod'); toast('Đã mở mục Dành cho người làm mod (Thêm › Cài đặt). Tắt game sẽ khóa lại.'); safe(rebuildAll); };
o.onkeydown = (e) => { if (e.key === 'Enter') thu(); };
hop.append(el('div', 'font-weight:700', '🛠 Mục dành cho người làm mod'), el('div', 'font-size:13px;line-height:1.45;color:#a31d1d', '⚠ Chỉ dành cho người làm mod. Người chơi không cần mở; mở cũng không thay đổi gì trong game.'), o,
row(btn('Mở', thu, 'nut-chinh'), btn('Hủy', dong, 'nut-nho')));
nen.onclick = (e) => { if (e.target === nen) dong(); }; nen.append(hop); document.body.append(nen); setTimeout(() => o.focus(), 50);
}
async function taiBoGame() {
const sc = [...document.querySelectorAll('script[src]')].map((x) => x.src).find((u) => /\/assets\/index-[^/]+\.js/.test(u));
if (!sc) { toast('Không thấy code game trên trang. Tải lại trang rồi thử lại.'); return; }
const goc = sc.slice(0, sc.indexOf('/assets/') + 1); const ban = sc.split('/').pop().replace(/\.js.*$/, '');
const hang = ['index.html', 'assets/' + sc.split('/').pop().split('?')[0]]; const da = new Set(); const tep = [];
const reAs = /["'`(\/]([\w-]+-[\w-]{8}\.(?:json|js|css|woff2|woff|ttf))(?![\w.])/g; const reDl = /["'`](\/(?:data|map)\/[\w./-]+\.(?:json|webp|png))["'`]/g;
const them = (x) => { if (!da.has(x) && !hang.includes(x)) hang.push(x); };
const lay = async (x) => { da.add(x); try { const r = await fetch(goc + x); if (!r.ok) return; const u8 = new Uint8Array(await r.arrayBuffer()); tep.push([x, u8]);
if (/\.(js|html|css)$/.test(x) && u8.length) { const t = new TextDecoder().decode(u8); for (const m of t.matchAll(reAs)) them('assets/' + m[1]); for (const m of t.matchAll(reDl)) them(m[1].slice(1)); } } catch (e) { /* bỏ tệp không lấy được */ } };
toast('⏳ Đang gom bộ game, đợi chút…');
while (hang.length) { const lo = hang.splice(0, 6); await Promise.all(lo.map(lay)); }
if (tep.length < 3) { toast('Không gom được tệp game. Mở lại game rồi thử lại.'); return; }
const T = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; }
const crc = (u) => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = T[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
const te = new TextEncoder(); const phan = []; const cd = []; let vt = 0;
for (const [x, u8] of tep) { const ten = te.encode('game/' + x); const c = crc(u8); const h = new DataView(new ArrayBuffer(30));
h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint32(14, c, true); h.setUint32(18, u8.length, true); h.setUint32(22, u8.length, true); h.setUint16(26, ten.length, true);
const g = new DataView(new ArrayBuffer(46)); g.setUint32(0, 0x02014b50, true); g.setUint16(4, 20, true); g.setUint16(6, 20, true); g.setUint16(8, 0x0800, true); g.setUint32(16, c, true); g.setUint32(20, u8.length, true); g.setUint32(24, u8.length, true); g.setUint16(28, ten.length, true); g.setUint32(42, vt, true);
phan.push(h, ten, u8); cd.push(g, ten); vt += 30 + ten.length + u8.length; }
const cdLen = cd.reduce((n, x) => n + x.byteLength, 0); const e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, tep.length, true); e.setUint16(10, tep.length, true); e.setUint32(12, cdLen, true); e.setUint32(16, vt, true);
const name = 'bo-game-' + ban + '.zip';
if (taiVe(name, new Blob([...phan, ...cd, e], { type: 'application/zip' }))) toast('Đã tải "' + name + '" (' + tep.length + ' tệp, ' + Math.round((vt + cdLen) / 1048576) + ' MB). Gửi cho người làm mod.');
act('tải cả bộ game');
}
const ngayGio = () => { const d0 = new Date(); const p2 = (n) => String(n).padStart(2, '0'); return d0.getFullYear() + '-' + p2(d0.getMonth() + 1) + '-' + p2(d0.getDate()) + '-' + p2(d0.getHours()) + p2(d0.getMinutes()); };
const SL_TEN = { tay: 'bấm tay', bi_canh: 'vừa vào bí cảnh', dot_pha: 'trước đột phá lớn' };
const BK = { db: null };
const bkDb = () => new Promise((ok, no) => { if (BK.db) return ok(BK.db); try { const rq = indexedDB.open('htt-sao-luu', 1);
rq.onupgradeneeded = () => rq.result.createObjectStore('kiep', { keyPath: 't' }); rq.onsuccess = () => { BK.db = rq.result; ok(BK.db); }; rq.onerror = () => no(rq.error); } catch (e) { no(e); } });
const bkAll = async () => { const db = await bkDb(); return new Promise((ok) => { const out = []; const tx = db.transaction('kiep'); const rq = tx.objectStore('kiep').openCursor();
rq.onsuccess = (e) => { const c = e.target.result; if (c) { out.push(c.value); c.continue(); } else ok(out.sort((p, q) => q.t - p.t)); }; rq.onerror = () => ok(out); }); };
async function saoLuu(why) {
try { if (CFG.saoLuu !== true && why !== 'tay') return false;
const r = runNow(); if (!r || r.ketThuc) return false; const data = TT.game.exportSave(); if (!data) return false; const db = await bkDb();
const rec = { t: Date.now(), why, nam: r.nam, ten: r.nhanVat.ten, kiep: r.kiep, cg: realmName(r.nhanVat.canhGioi, r.nhanVat.tieuCanhGioi), data };
await new Promise((ok) => { const tx = db.transaction('kiep', 'readwrite'); tx.objectStore('kiep').put(rec); tx.oncomplete = ok; tx.onerror = ok; });
const all = await bkAll(); const keep = Math.max(1, Number(CFG.saoLuuSo) || 3);
if (all.length > keep) await new Promise((ok) => { const tx = db.transaction('kiep', 'readwrite'); for (const x of all.slice(keep)) tx.objectStore('kiep').delete(x.t); tx.oncomplete = ok; tx.onerror = ok; });
act('sao lưu kiếp: ' + why); feed('💾 Đã sao lưu kiếp (' + (SL_TEN[why] || why) + ').'); return true; } catch (e) { note(e); return false; }
}
const canDotPhaLon = (nv) => { const R0 = C('kernel/realms'); const need = safe(() => R0.tuViCan(nv.canhGioi, nv.tieuCanhGioi), null); return !!(need && nv.tuVi >= need && nv.tieuCanhGioi >= (R0.TIEU_MAX ?? 3)); };
const kiemSaoLuuDotPha = () => { const r = runNow(); if (!r || r.ketThuc || r.tran || r.active) return; const nv = r.nhanVat; if (!canDotPhaLon(nv)) return;
const k = seedKey() + '|' + nv.canhGioi; CFG.slDot = CFG.slDot || {}; if (CFG.slDot[k]) return; CFG.slDot[k] = 1; const ks = Object.keys(CFG.slDot); if (ks.length > 30) delete CFG.slDot[ks[0]]; saveCfg(); ranh(() => saoLuu('dot_pha'), 5000); };
const surfaceNow = () => { const o = {}; for (const m of Object.keys(TT.core || {}).sort()) { try { o[m] = Object.keys(TT.core[m]).sort(); } catch (_) { /* bỏ qua */ } } return o; };
const gameMethods = () => { const s = new Set(); let o = TT.game; while (o && o !== Object.prototype) { for (const n of Object.getOwnPropertyNames(o)) s.add(n); o = Object.getPrototypeOf(o); } return [...s].sort(); };
function goiBaoCao() { const phan = {}; for (const k of Object.keys(NEEDS)) phan[k] = missing(k);
return JSON.stringify({ mod: VER, game: safe(() => TT.gameVersion, '?'), api: safe(() => TT.apiVersion, '?'), luc: new Date().toISOString(), may: navigator.userAgent,
phan, doLai: Object.fromEntries(Object.entries(FNMAP).filter(([, v]) => v).map(([k, v]) => [k, v.m])), thieu: Object.keys(FNMAP).filter((k) => !FNMAP[k]), tat: DISABLED,
loi: ERR.slice(-30), cham: CHAM.slice(-20), viec: ACT.slice(-40), gameHam: gameMethods(), core: surfaceNow() }, null, 1); }
async function taiFileGame(kind) {
try { let url = null; let name = null;
if (kind === 'js') { url = [...document.querySelectorAll('script[src]')].map((x) => x.src).find((u) => /\/assets\/index-[^/]+\.js/.test(u)); }
else { const rs = performance.getEntriesByType('resource').map((x) => x.name); url = rs.find((u) => /\/content-[A-Za-z0-9_-]+\.json/.test(u) && !/content-(en|zh)-/.test(u)) || rs.find((u) => /\/v1\/content/.test(u));
if (url && !/\.json/.test(url)) name = 'content-' + safe(() => TT.gameVersion, 'moi') + '.json'; }
if (!url) { toast('Không thấy file ' + (kind === 'js' ? 'code' : 'nội dung') + ' game trên trang. Tải lại trang rồi thử lại.'); return; }
name = name || url.split('/').pop().split('?')[0]; toast('⏳ Đang lấy ' + name + '…');
const res = await fetch(url, { cache: 'force-cache' }); const bl = await res.blob();
if (taiVe(name, bl)) toast('Đã tải ' + name + ' (' + num(Math.round(bl.size / 1024)) + ' KB) vào thư mục Tải về.'); act('tải ' + kind + ' game');
} catch (e) { note(e); toast('Không tải được: ' + (e.message || e)); } }
function kiemBanGame() { const v = safe(() => TT.gameVersion, null); if (!v) return; const cu = CFG.banGame; if (cu === v) return; CFG.banGame = v; saveCfg(); if (!cu) return;
const off = Object.keys(NEEDS).filter((k) => missing(k).length); const g = G();
const gm = ['huntTargets', 'targetedHunt', 'duKienTran', 'tocChienTran', 'encounterView', 'choose', 'travelTo', 'readCtx', 'exportSave', 'realmTripView'].filter((k) => typeof g[k] !== 'function');
const nDoLai = Object.keys(FNMAP).filter((k) => FNMAP[k]).length; const hong = off.concat(gm);
notify('mod', 'gv|' + v, 'Game lên bản ' + v + ' (trước: ' + cu + ')', (hong.length ? hong.length + ' phần tạm khóa: ' + hong.join(', ') + '. Phần khác vẫn chạy bình thường.' : 'Mod tự kiểm xong: mọi phần vẫn chạy.') + (nDoLai ? ' Đã tự dò lại ' + nDoLai + ' hàm game đổi chỗ.' : '') + (hong.length ? ' Rảnh thì Thêm → Cài đặt → 📦 Gói đối chiếu, gửi nhóm để vá.' : ''), { open: ['them', 'gt'], lv: hong.length ? 'do' : 'vang' });
act('game đổi bản ' + cu + ' → ' + v + ', khóa ' + hong.length); }
let BC_CACHE = { k: '', list: [] };
function bcList(ctx) {
const k = seedKey() + '|' + Math.floor(ctx.run.nam * 4) + '|' + ctx.run.daKhamPha.length + '|' + (CFG.heLo ? 1 : 0) + '|' + ctx.run.viTri; if (BC_CACHE.k === k) return BC_CACHE.list;
const vp = fn('encounter/director', 'viewPlace'); const out = []; if (!vp) return out;
const run = safe(() => structuredClone(ctx.run), null); if (!run) return out; const cx = { ...ctx, run };
const RL = C('kernel/realms').CANH_GIOI || []; const idx = (t) => RL.findIndex((x) => norm(x.ten) === norm(t)); const cg = ctx.run.nhanVat.canhGioi | 0;
const slots = CFG.heLo ? (ctx.world.slots || []).map((s) => s.id) : ctx.run.daKhamPha;
for (const s of slots) { const inf = safe(() => ctx.world.info(s), null); if (!inf || !inf.diaDanh || inf.diaDanh.loai !== 'bi_canh') continue;
run.viTri = s; run.oNoi = s; const v = safe(() => vp(cx), null); const rv = v && v.realm; if (!rv) continue;
const [lo0, hi0] = String(rv.window || '').split(/\s*[–-]\s*/); const lo = idx(lo0); const hi = idx(hi0);
out.push({ slot: s, ten: inf.ten, type: rv.type, window: rv.window, open: !!rv.open, years: Number(rv.years) || 0, entered: !!rv.entered, hop: lo >= 0 && hi >= 0 ? cg >= lo && cg <= hi : null, ty: travelY(ctx, s) }); }
BC_CACHE = { k, list: out }; return out; }
const tkList = (ctx) => (ctx.run.theGioi?.dangDien || []).filter((e) => e.wave && e.slot && (e.daBiet || CFG.heLo)).map((e) => ({ slot: e.slot, den: e.denNam, tide: e.wave.tide, ten: safe(() => ctx.content.realmTemplates?.get?.(e.wave.template)?.ten, null) || 'Triều Khư', ty: travelY(ctx, e.slot) }));
const quanTamBtn = (key, ten, slot, kind, nam0, again) => { CFG.quanTam = CFG.quanTam || {}; const on = !!CFG.quanTam[key];
return btn(on ? '⭐' : '☆ Quan tâm', () => { if (on) delete CFG.quanTam[key]; else CFG.quanTam[key] = { ten, slot, kind, nam: nam0 ?? null }; saveCfg(); act('quan tâm ' + key); cdChay('kiem', runChecks); if (again) again(); }, on ? 'nut-phu' : 'nut-nho'); };
function bcSection(b, ctx, again) {
const nam = ctx.run.nam; const tk = tkList(ctx).sort((p, q) => (p.ty ?? 1e9) - (q.ty ?? 1e9));
if (tk.length) { b.append(nhomT('🌊 Đại bí cảnh đang mở'));
for (const x of tk) b.append(card(x.ten + ' · ' + placeName(ctx, x.slot), 'Mức nước ' + (x.tide === 'sau' ? 'sâu (mở tới Lõi)' : 'nông') + ' · còn ' + yrs(x.den - nam) + ' nữa đóng (năm ' + Math.floor(x.den) + ')' + (x.ty !== null ? ' · ' + diMat(x.ty) : '') + (x.ty !== null && x.ty > x.den - nam ? '\n⚠ Xuất phát bây giờ thì không kịp.' : ''), 'lam', goBtn(ctx, x.slot))); }
const L = bcList(ctx); if (!L.length && !tk.length) { b.append(el('div', S.sub, CFG.heLo ? 'Bản đồ này không có bí cảnh nào.' : 'Chưa khám phá bí cảnh nào. Bí cảnh là nơi có biểu tượng bí cảnh trên bản đồ; bật Hé lộ để xem cả nơi chưa tới.')); return; }
const q = input('🔍 Tên bí cảnh hoặc loại (vạn dược, vương lăng…)', lsGet('timBc', '')); const loc = el('div'); const list = el('div', 'display:grid;gap:5px');
const ve = () => { lsSet('timBc', q.value); list.replaceChildren(); const t = norm(q.value); const chiHop = CFG.bcHop !== false && !CFG.heLo;
const an = !t && chiHop ? L.filter((x) => x.hop === false).length : 0;
if (t && khopTen('trieu khu dai bi canh', t) >= 3) list.append(tk.length ? card('🌊 Triều Khư đang mở: ' + tk.length + ' cửa', 'Xem ở phần "Đại bí cảnh đang mở" phía trên.', 'lam') : card('🌊 Triều Khư', 'Đại bí cảnh mở theo đợt triều, chưa có đợt nào bạn biết đang mở. Tin đợt triều tới hiện ở Nhật ký / Thế cục của game; mod tự báo khi mở và khi nước sắp dâng.', 'vang'));
const kq = L.filter((x) => (!t || khopTen(x.ten + ' ' + x.type, t)) && (t || !chiHop || x.hop !== false))
.sort((p, q2) => (q2.open && q2.hop !== false) - (p.open && p.hop !== false) || (p.open ? 0 : p.years) - (q2.open ? 0 : q2.years) || (p.ty ?? 1e9) - (q2.ty ?? 1e9));
for (const x of kq.slice(0, 20)) { const khi = x.open ? 'đang mở, còn ' + yrs(x.years) + ' nữa đóng' : 'khai mở sau ' + yrs(x.years) + ' (năm ' + Math.floor(nam + x.years) + ')';
const c = card(x.ten + ' · ' + x.type, 'Cảnh giới vào được: ' + x.window + (x.hop === false ? (CFG.heLo ? ' · 🔒 cần cảnh giới ' + x.window : ' (chưa hợp cảnh giới của bạn)') : '') + '\n' + khi + (x.entered ? ' · kỳ này đã vào' : '') + (x.ty !== null ? ' · ' + diMat(x.ty) : ''), x.open && x.hop !== false && !x.entered ? 'xanh' : x.hop === false ? null : 'lam', goBtn(ctx, x.slot));
if (x.open && x.hop !== false) safe(() => { const d = dongTruyenTong(ctx, x.slot, nam + x.years); if (d) c.append(d); });
c.append(row(quanTamBtn('bc|' + x.slot, x.type + ' · ' + x.ten, x.slot, 'bc', x.open ? nam : nam + x.years, again))); list.append(c); }
if (!kq.length && !list.children.length) list.append(el('div', S.sub, t ? 'Không có bí cảnh nào tên như vậy trong số nơi bạn đã khám phá' + (CFG.heLo ? '' : ' (bật Hé lộ để tìm cả nơi chưa tới)') + '.' : 'Không thấy bí cảnh nào.')); if (an) list.append(el('div', S.sub, an + ' bí cảnh đang ẩn vì chưa hợp cảnh giới (gõ tên để tìm, hoặc tắt lọc bên trên).')); if (kq.length > 20) list.append(el('div', S.sub, '… còn ' + (kq.length - 20) + ', gõ thêm để lọc.')); };
loc.append(batTat('Chỉ bí cảnh hợp cảnh giới của tôi', () => CFG.bcHop !== false, (v) => { CFG.bcHop = v; }, 'Mỗi bí cảnh chỉ cho vào trong một khoảng cảnh giới (game ghi ở màn nơi chốn). Tắt để xem hết.', ve));
q.addEventListener('input', () => { clearTimeout(q._t); q._t = setTimeout(ve, 200); }); b.append(q, loc, list); ve();
}
function tripView(a, ctx, again) {
const g = G(); const v = safe(() => g.realmTripView(), null); const br = safe(() => g.realmBrief(), null) || {}; const t = ctx.run.realmTrip || {};
if (!v) { a.append(lock('Trợ lý bí cảnh', 'bản game này không cho đọc chuyến đi')); return; }
const con = Math.max(0, (Number(v.limit) || 0) - (Number(v.day) || 0)); const zn = (id) => { const z = (v.zones || []).find((x) => x.id === id || x.name === id); return z ? (z.name && z.name !== '?' ? z.name : z.kindName + ' (chưa tới)') : id; };
const trieu = typeof v.tideDay === 'number'; const conTrieu = trieu ? v.tideDay - v.day : null;
const h = card('🌀 ' + (v.name || 'Bí cảnh') + (v.grand ? ' · đại bí cảnh' : ''), 'Ngày ' + v.day + ' / ' + v.limit + ' · còn ' + con + ' ngày · đã xong ' + (v.progress?.done ?? 0) + ' / ' + (v.progress?.total ?? '?') + ' khu' + (v.progress?.wins ? ' · thắng ' + v.progress.wins + ' trận' : '') + (v.injury && v.injury.level ? '\n🩸 ' + v.injury.name : ''), con <= 3 || (trieu && conTrieu <= 0) ? 'do' : con <= 8 ? 'vang' : 'xanh');
a.append(h);
for (const s of v.alerts || []) h.append(line('⚠ ' + (s.text || s), null, MUC.do));
for (const s of v.status || []) h.append(line('● ' + (s.text || s)));
if (trieu) h.append(line(conTrieu > 0 ? '🌊 Còn ' + conTrieu + ' ngày nữa nước bắt đầu dâng (ngày ' + v.tideDay + '). Dâng rồi thì lo lên bờ: hết hạn còn ở dưới phải lặn về, mất bớt đồ, hoặc kẹt lại 20 đến 60 năm. Cổ quy đưa tới một nơi đã thấy trong 1 ngày.' : '🌊 Nước đang dâng: lên bờ ngay. Hết hạn còn ở dưới thì mất bớt đồ hoặc kẹt lại 20 đến 60 năm.', null, conTrieu > 0 ? MUC.vang : MUC.do));
else if (con <= 5) h.append(line('⚠ Còn ' + con + ' ngày: lo đường ra trước, kẻo bị đẩy ra hoặc kẹt.', null, MUC.do));
for (const f of (v.forecast || []).slice(0, 4)) h.append(line('🔮 Ngày mai: ' + (f.text || '') + (f.zone ? ' (' + zn(f.zone) + ')' : ''), null, MUC.vang));
a.append(section('bc_luat', '📜 Luật của ' + (v.name || 'bí cảnh'), (b) => { if (br.story) b.append(el('div', S.sub + ';font-style:italic', br.story));
for (const r of br.rules || []) b.append(el('div', S.txt, '· ' + r)); if (br.rule && br.rule.text) b.append(el('div', S.txt, '· ' + (br.rule.name ? br.rule.name + ': ' : '') + br.rule.text));
b.append(el('div', S.txt, '· Mỗi chuyến bí cảnh chỉ một lần cơ duyên phá bình cảnh có tác dụng.'));
if ((br.special || []).length) b.append(el('div', S.txt, '· Đồ riêng của nơi này: ' + br.special.map((id) => itemName(ctx, id)).join(', '))); }, true));
const ex = br.exit || {}; const cua = (v.zones || []).filter((z) => z.kind === 'cua'); const gate = t.ext && t.ext.gate;
a.append(section('bc_ra', '🚪 Cách ra: ' + (ex.name || t.exit || '?'), (b) => { if (ex.text) b.append(el('div', S.txt, ex.text));
if (gate) b.append(line('● Điểm hẹn mở cửa: ' + zn(gate) + ((v.zones || []).find((z) => z.id === gate)?.seen === 'hidden' ? ' · chưa tìm thấy trên bản đồ' : ''), null, MUC.lam));
else if (cua.length) b.append(line('● Cửa ra đã biết: ' + cua.filter((z) => z.seen !== 'hidden').map((z) => zn(z.id)).join(', '), null, MUC.lam));
for (const ac of v.actions || []) if (ac.action === 'exit') b.append(line((ac.disabled ? '✕ ' : '✓ ') + ac.label + (ac.disabled ? ': ' + ac.disabled : ''), null, ac.disabled ? 'var(--muc-nhat)' : MUC.xanh)); }, true));
const op = br.opportunity; const ov = v.opportunity; const ot = t.opportunity || {};
if (op) a.append(section('bc_cd', '💎 Đại cơ duyên: ' + op.name, (b) => { for (const s of op.steps || []) b.append(el('div', S.txt, '· ' + s));
if (ov) { const ST = { hidden: 'chưa ai lấy', held: 'có người đang cầm', out: 'đã bị mang ra ngoài', mine: 'đạo hữu đang cầm' };
b.append(line('Trạng thái: ' + (ST[ov.state] || ov.state) + (ov.holder ? ' · ' + ov.holder.name + ' ở ' + zn(ov.holder.zone) : ''), null, ov.state === 'mine' ? MUC.xanh : ov.state === 'held' ? MUC.do : null));
b.append(line('Ấn: có ' + (ov.have ?? 0) + ' / cần ' + (ov.need ?? '?') + ' · ' + (ov.seals || []).map((s) => s.name + (s.mine ? ' ✓' : s.holderName ? ' (' + s.holderName + ' giữ)' : s.zone ? ' (' + zn(s.zone) + ')' : '')).join(', '), null, MUC.vang));
const cand = (ov.candidates || []).filter((c0) => !c0.ruledOut); if (cand.length) b.append(el('div', S.sub, 'Nơi khả nghi còn lại: ' + cand.map((c0) => zn(c0.zone) + (c0.real ? ' ✓ thật' : '')).join(', ')));
const unread = (ov.clues || []).filter((c0) => !c0.read && !c0.broken); if (unread.length) b.append(el('div', S.sub, 'Bia manh mối chưa đọc: ' + unread.map((c0) => c0.name + ' (' + zn(c0.zone) + ')').join(', '))); }
else if ((ot.seals || []).length) b.append(line('Ấn cần: ' + (ot.need ?? '?') + ' · ấn đài: ' + ot.seals.map((x) => x.name + ' (' + zn(x.zone) + ')').join(', '), null, MUC.vang));
b.append(el('div', S.sub, 'Mang được ra ngoài là giữ, chết thì mất. Không giành được thì mỗi ấn còn giữ khi ra đổi thành 2 năm tu luyện, nên ấn vẫn đáng nhận.')); }, true));
if (v.goal) a.append(section('bc_goal', '🎯 ' + v.goal.name, (b) => { for (const pc of v.goal.pieces || []) b.append(line((pc.has ? '✓ ' : '· ') + pc.name + (pc.place ? ' · ở ' + pc.place : '') + (pc.absent ? ' (chuyến này không có)' : ''), null, pc.has ? MUC.xanh : null));
if (v.goal.target) b.append(el('div', S.txt, 'Đích: ' + v.goal.target + (v.goal.missing ? ' · thiếu ' + v.goal.missing + ' mảnh thì bị áp chế thêm ' + v.goal.penalty + ' bậc (mất ' + v.goal.penaltyPct + '% sức)' : ' · đủ mảnh'))); }, true));
const ppl = v.people || [];
a.append(section('bc_nguoi', '⚔ Tu sĩ khác trong bí cảnh (' + ppl.length + ')', (b) => { if (!ppl.length) b.append(el('div', S.sub, 'Chưa gặp ai.'));
const TN = { tham: 'tham', khon: 'khôn', can: 'cẩn trọng' }; const OD = { de: 'dễ thắng', ngang: 'ngang sức', kho: 'khó thắng' };
for (const pp of ppl.slice(0, 15)) b.append(line((pp.ally ? '🤝 ' : pp.attitude === 'hostile' ? '😠 ' : '· ') + pp.name + ' · ' + zn(pp.zone) + (pp.stale ? ' (thấy lần cuối)' : '') + (pp.holding ? ' · 💎 ĐANG CẦM BẢO VẬT' : '') + (pp.seals ? ' · ' + pp.seals + ' ấn' : '') + (pp.temper ? ' · tính ' + (TN[pp.temper] || pp.temper) : '') + (pp.odds ? ' · ' + (OD[pp.odds] || pp.odds) : '') + (pp.intent && pp.intent.text ? ' · ↳ ngày mai: ' + pp.intent.text : ''), null, pp.holding ? MUC.do : pp.attitude === 'hostile' ? MUC.vang : null));
for (const x of v.aims || []) b.append(el('div', S.sub, '🎯 ' + (x.text || x)));
b.append(el('div', S.sub, 'Ý định ngày mai chỉ thấy với người trong tầm thần thức (theo game). Gặp thì kết minh, đánh hoặc tránh mặt ở bảng khu của game.')); }, ppl.some((pp) => pp.holding || pp.attitude === 'hostile')));
a.append(section('bc_tui', '🎒 Túi gom · ' + (v.bag?.text || 'trống'), (b) => {
const its = v.bag?.items || []; if (!its.length) b.append(el('div', S.sub, 'Chưa nhặt được gì.'));
for (const x of its.slice(0, 30)) b.append(el('div', S.txt, '· ' + (x.name || x.ten || itemName(ctx, x.id)) + (x.n || x.qty || x.so ? ' ×' + (x.n || x.qty || x.so) : '')));
b.append(el('div', S.sub, 'Đồ trong túi gom chỉ vào túi đồ khi ra khỏi bí cảnh. Bị đẩy ra hoặc phá vách thì có thể rơi mất.'));
if ((v.allies || []).length) b.append(el('div', S.txt, '🤝 Đồng hành: ' + v.allies.map((x) => x.name || x.ten || x).join(', '))); }, false));
if (br.trait) a.append(section('bc_dt', '✳ Đặc điểm: ' + br.trait.name, (b) => { b.append(el('div', S.txt, br.trait.text || '')); }, false));
a.append(section('bc_nk', '📜 Nhật ký chuyến đi', (b) => { for (const j of (v.journal || []).slice(0, 12)) b.append(el('div', S.txt, 'Ngày ' + j.day + ': ' + j.text)); }, false));
a.append(giaiThich('Mod chỉ đọc và nhắc. Đi lại trong bí cảnh đạo hữu tự bấm trên bản đồ: mỗi bước tốn ngày, sai một bước là mất đồ. Tự săn tạm nghỉ trong bí cảnh, ra là chạy lại.'));
}
const LK_TEN = ['rất loãng', 'loãng', 'vừa', 'dồi dào'];
function lkList(ctx) { const sq = fn('world/spirit_qi', 'spiritQi'); const tier = fn('world/spirit_qi', 'qiTierOf'); const bac = fn('index', 'bacNguoiChoi'); const rad = fn('world/spirit_qi', 'qiSenseRadius');
if (!sq) return null; const nv = ctx.run.nhanVat; const me = safe(() => ctx.world.info(ctx.run.viTri).slot, null); const R = CFG.heLo ? Infinity : (safe(() => rad(nv, ctx.content), 0) || 0);
const NUM = safe(() => C('balance/cultivation').LINH_KHI_NUMBERS, null) || [{ heSo: 0.7 }, { heSo: 0.85 }, { heSo: 1 }, { heSo: 1.25 }]; const b0 = safe(() => bac(nv), null);
const out = []; for (const sl of ctx.world.slots || []) { if (!me) break; const d = Math.hypot(sl.x - me.x, sl.y - me.y); if (d > R) continue;
const q = safe(() => sq(ctx, sl.id), null); if (q === null) continue; const ti = b0 !== null && tier ? safe(() => tier(q - b0), null) : null;
out.push({ slot: sl.id, q, ti, heSo: ti !== null ? NUM[ti]?.heSo : null, src: safe(() => fn('world/spirit_qi', 'spiritQiSource')(ctx, sl.id), null), d }); }
return { R, list: out.sort((p, q) => q.q - p.q || p.d - q.d) }; }
function lkSection(b, ctx, again) { const res = lkList(ctx); if (!res) { b.append(lock('Tìm chỗ linh khí', 'bản game này thiếu hàm linh khí')); return; }
if (!CFG.heLo && !(res.R > 0)) { b.append(el('div', S.sub, 'Phàm nhân chưa cảm được linh khí. Lên Luyện Khí là thấy.')); return; }
const here = res.list.find((x) => x.slot === ctx.run.viTri);
if (here) b.append(el('div', S.txt, 'Chỗ đang đứng: linh khí ' + num(here.q, 1) + (here.ti !== null ? ' · ' + LK_TEN[here.ti] + ' (tu luyện ×' + here.heSo + ')' : '')));
for (const x of res.list.filter((y) => y.slot !== ctx.run.viTri).slice(0, 12)) { const ty = travelY(ctx, x.slot); const lv = safe(() => regionLevel(ctx, x.slot), null);
const c = card(placeName(ctx, x.slot), 'Linh khí ' + num(x.q, 1) + (x.ti !== null ? ' · ' + LK_TEN[x.ti] + ' · tu luyện ×' + x.heSo : '') + (x.src ? ' · ' + x.src : '') + (ty !== null ? '\n' + diMat(ty) : '') + (lv && MUC_TEN[lv] ? ' · vùng ' + MUC_TEN[lv] : ''), x.ti === 3 ? 'xanh' : x.ti === 2 ? 'lam' : null, goBtn(ctx, x.slot));
c.append(row(quanTamBtn('lk|' + x.slot, 'Linh khí ' + placeName(ctx, x.slot), x.slot, 'lk', null, again))); b.append(c); }
b.append(el('div', S.sub, 'Số linh khí và bậc (×tu luyện khi bế quan) lấy từ đúng hàm của game, so với cảnh giới hiện tại. ' + (CFG.heLo ? 'Hé lộ: xét cả bản đồ.' : 'Chỉ xét nơi trong tầm cảm linh khí (thần thức càng cao càng xa).') + ' Nơi có chủ, cấm địa thì vẫn phải tự xem có ở được không.')); }
const LOAI_TIEM = [['', 'Tất cả'], ['hop', '✦ Hợp tôi'], ['cong_phap', 'Công pháp'], ['phap_khi', 'Pháp khí'], ['dan_duoc', 'Đan dược'], ['linh_duoc', 'Linh dược'], ['phu_luc', 'Phù'], ['don_phuong', 'Đan phương'], ['nguyen_lieu', 'Nguyên liệu'], ['khac', 'Khác']];
const hopToi = (ctx, it) => { const nv = ctx.run.nhanVat; const he = nv.linhCan?.he || []; const cg = nv.canhGioi | 0;
if (!['cong_phap', 'phap_khi'].includes(it.loai)) return false; const c0 = Number(it.canh_gioi ?? -9); if (c0 < cg - 1 || c0 > cg) return false;
return !(it.he || []).length || (it.he || []).some((h) => he.includes(h)); };
const whereBuyNode = (ctx, id, max) => { const w = whereBuy(ctx, id, max || 3); if (!w.length) return null; const box = el('div', 'display:grid;gap:3px');
for (const x of w) box.append(line('🏪 ' + x.ten + (x.rong ? ' (lưu động, có thể đã đi)' : '') + ' · ' + placeName(ctx, x.slot) + (x.y !== null ? ' (' + (x.y === 0 ? 'tại đây' : yrs(x.y)) + ')' : ''), x.y === 0 ? null : goBtn(ctx, x.slot), MUC.xanh));
box.setAttribute('data-tip', 'Kệ hàng hiện tại của các tiệm ở nơi bạn đã khám phá, đọc bằng đúng hàm của game. Gần nhất lên đầu. Tiệm làm mới kệ theo kỳ.'); return box; };
function tiemSection(b, ctx, again) {
if (!SHOP.idx || SHOP.key !== seedKey() + '|' + Math.floor(ctx.run.nam)) { buildShopIndex(ctx, again); if (!SHOP.idx) { b.append(el('div', S.sub, '⏳ Đang dò kệ các tiệm đã khám phá… ' + SHOP.done + '/' + SHOP.total)); return; } }
const q = input('🔍 Tên món (vd: trúc cơ đan, kiếm)', lsGet('timTiem', '')); const list = el('div', 'display:grid;gap:5px'); let loai = lsGet('timTiemL', '');
const chips = el('div'); const veChip = () => { chips.replaceChildren(chonNut(LOAI_TIEM, (v) => v === loai, (v) => { loai = v; lsSet('timTiemL', v); veChip(); ve(); })); };
const ve = () => { lsSet('timTiem', q.value); list.replaceChildren(); const t = norm(q.value); const tui = ctx.run.nhanVat.tuiDo || {}; const kq = [];
for (const [id, l] of SHOP.idx) { const it = ctx.content.items.get(id); if (!it) continue;
if (loai === 'hop' ? !hopToi(ctx, it) : loai === 'khac' ? LOAI_TIEM.some((x) => x[0] === it.loai) : loai && it.loai !== loai) continue;
if (t && !khopTen(it.ten, t)) continue; const y = Math.min(...l.map((x) => travelY(ctx, x.slot) ?? 1e9)); kq.push({ it, y }); }
kq.sort((p, q2) => (loai === 'hop' ? (q2.it.pham_cap ?? 0) - (p.it.pham_cap ?? 0) || (q2.it.bi_dong?.toc_do ?? 0) - (p.it.bi_dong?.toc_do ?? 0) : 0) || p.y - q2.y || p.it.ten.localeCompare(q2.it.ten, 'vi'));
for (const { it } of kq.slice(0, 15)) { const co = Math.floor(tui[it.id] || 0);
const c = card(it.ten + ' · ' + (PHAM[it.pham_cap ?? 0] || '') + ' phẩm', 'Giá gốc ~' + num(it.gia || 0) + ' linh thạch (tiệm thêm bớt theo nơi)' + (it.canh_gioi !== undefined ? ' · ' + realmName(it.canh_gioi, 0).replace(/ Sơ kỳ$/, '') : '') + ((it.he || []).length ? ' · hệ ' + it.he.map((h) => HE_TEN[h] || h).join(', ') : '') + (co ? ' · đang có ' + co : ''), loai === 'hop' ? 'xanh' : null);
const w = whereBuyNode(ctx, it.id, 3); if (w) c.append(w); list.append(c); }
if (!kq.length) list.append(el('div', S.sub, loai === 'hop' ? 'Chưa thấy công pháp, pháp khí hợp linh căn và cảnh giới đang bán ở các tiệm đã khám phá. Đi thêm thành lớn, phường thị rồi xem lại.' : 'Các tiệm đã khám phá chưa bán món nào khớp.'));
if (kq.length > 15) list.append(el('div', S.sub, '… còn ' + (kq.length - 15) + ' món, gõ thêm để lọc.')); };
q.addEventListener('input', () => { clearTimeout(q._t); q._t = setTimeout(ve, 250); }); veChip(); b.append(q, chips, list); ve();
b.append(el('div', S.sub, '✦ Hợp tôi: công pháp, pháp khí cùng hệ linh căn, cảnh giới bằng hoặc thấp hơn 1 bậc, phẩm cao lên đầu. Chỉ mục ' + SHOP.idx.size + ' món ở ' + ctx.run.daKhamPha.length + ' nơi đã khám phá.')); }
const CHE = { an: false };
const kiemCheGame = () => { if (CFG.thuNho === false || CFG.boCuc === 'trai') { CHE.busy = false; return; } const r = runNow(); const ban = !!(r && (r.active || r.tran || r.bienCo || r.realmTrip)) && !AUTO.on;
if (ban && !CHE.busy && WIN.el) { CHE.an = true; WIN.close(); act('thu nhỏ: game đang mở sự kiện'); }
else if (!ban && CHE.busy && CHE.an) { CHE.an = false; if (!WIN.el) WIN.open(null); }
CHE.busy = ban; };
const HT_VIEC = [['ev.hd_hai_thuoc_dai', 'hai', [0], 'Hái thuốc dại'], ['ev.hd_hai_duoc_vien', 'hai', [0], 'Hái dược viên'], ['ev.hd_thu_linh_dien', 'hai', [0], 'Thu linh điền'],
['ev.hd_dao_quang_mach', 'dao', [0], 'Đào quặng mạch'], ['ev.km_dao_khoang', 'dao', [0], 'Đào khoáng'],
['ev.vt_ht_than_thuc', 'thanThuc', [1], 'Thần thức quét vùng: tìm linh dược'], ['ev.vt_ht_than_thuc', 'amKhi', [0], 'Thần thức quét vùng: lần theo âm khí']];
const htBat = (k) => !!(CFG.san.ht || {})[k];
const htViecHere = (ctx) => { const vp = fn('encounter/director', 'viewPlace'); if (!vp) return []; const run = safe(() => structuredClone(ctx.run), null); if (!run) return [];
run.oNoi = run.viTri; const v = safe(() => vp({ ...ctx, run }), null); return ((v && v.hoatDong) || []).filter((h) => !h.lockedReason); };
const BIG_CACHE = new Map();
let BIG_TT = false;
const tanThuOn = () => { const m = CFG.tanThu || 'tu_dong'; if (m === 'bat') return true; if (m === 'tat') return false; return (safe(() => TT.state().run?.nhanVat?.canhGioi, 9) ?? 9) <= 2; };
const LC_CS = { than_thuc: 'thần thức', ngo_tinh: 'ngộ tính', dao_tam: 'đạo tâm', can_cot: 'căn cốt', the_chat: 'thể chất', khi_van: 'khí vận', than_phap: 'thân pháp', luc: 'lực' };
const LC_MAU = { kc: ['#fff3c4', '#c9971a', '#a07a10'], loi: ['#dcefdc', '#2f7a3a', '#2f7a3a'], danh: ['#fde3c8', '#c46a16', '#c46a16'], danhManh: ['#f6dcd6', '#b8322a', '#b8322a'], hai: ['#f6dcd6', '#b8322a', '#b8322a'], trong: ['#eeeae2', '#9a8f80', '#7d7262'], khoa: ['#f3f1ec', '#c9c2b6', '#9a9184'] };
function phanLoaiLC(ct, o, vars, cg, avail, rl, def, dep) {
const R = { loi: [], loiT: [], hai: [], danh: [], big: false, dk: false, nam: 0, luot: 0, roi: 0, tang: [] };
const tdo = safe(() => fn('character/character', 'tocDoTuLuyen')(TT.state().run.nhanVat, ct), 0) || 0;
const tvTxt = (nam) => (tdo > 0 ? '+' + num(Math.round(nam * 5 * tdo)) + ' tu vi' : 'tu vi ≈ ' + Math.round(nam * 10) / 10 + ' năm');
if (avail === false) return { tier: 'khoa', ic: '⚪', dong: [['khoa', 'chưa đủ điều kiện để chọn']] };
const num = (v) => (typeof v === 'number' ? v : typeof v === 'object' && v ? Number(v.so ?? v.gia_tri ?? v.muc ?? NaN) : Number(v));
const giai = (x) => (typeof x === 'string' ? x.replace(/^\{(\w+)\}$/, (m, k) => (typeof vars?.[k] === 'string' ? vars[k] : m)) : x);
const gon = CFG.heLoMuc !== 'du';
const di = (L, bai, dk0) => { for (const e of L || []) { if (!e || typeof e !== 'object') continue; const thang = e.if === 'won' || (e.if && typeof e.if === 'object' && e.if.node_flag === 'won' && Object.keys(e.if).length === 1); if (e.if && !thang) R.dk = true; const inT = thang || dk0 === 'T'; const dk = dk0 === true || (!!e.if && !thang); const bo = gon && dk && !bai; const big0 = R.big;
const L2 = bai ? R.hai : bo ? [] : inT ? R.loiT : R.loi; const H = R.hai;
if ('goto_scene' in e && !bai && def && def.scenes && def.scenes[e.goto_scene] && (dep || 0) < 6 && !R.tang.includes(def.scenes[e.goto_scene])) R.tang.push(def.scenes[e.goto_scene]);
if ('combat' in e && !bai) { const en = safe(() => ct.enemies.get(giai(e.combat)), null); R.danh.push(en ? { ten: en.ten, cg: en.canh_gioi || 0, muc: e.muc || '' } : { ten: 'đối thủ', cg: null, muc: e.muc || '' }); }
if ('san_yeu' in e && !bai) R.luot = Math.max(R.luot, e.san_yeu === true ? 1 : num(e.san_yeu) || 1);
if ('roi_toc' in e && !bai) R.roi = Math.max(R.roi, num(e.nhan) || 1);
if ('injury' in e) H.push('bị thương' + (bai ? ' nếu bại' : ''));
if ('remove_item' in e) H.push('mất ' + (safe(() => ct.items.get(giai(typeof e.remove_item === 'string' ? e.remove_item : e.remove_item?.id))?.ten, null) || 'đồ') + (bai ? ' nếu bại' : ''));
if ('linh_thach' in e) { const x = num(e.linh_thach); if (x < 0) H.push('−' + num(-x) + ' linh thạch'); else if (x > 0 && !bai) L2.push('+' + num(x) + ' linh thạch'); }
for (const k of ['add_item', 'roi_quy']) if (k in e && !bai) { const id = giai(typeof e[k] === 'string' ? e[k] : e[k]?.id); const it = typeof id === 'string' && !id.includes('{') ? safe(() => ct.items.get(id), null) : null;
if (it) { L2.push('⟦' + (it.pham_cap || 0) + '|' + (it.theo_kiep || it.noi_tai?.mang_qua_kiep ? 1 : 0) + '⟧' + it.ten); if ((it.pham_cap || 0) >= 5) R.big = true; } else if (!gon) L2.push('đồ ngẫu nhiên'); }
if ('stat' in e && e.stat && typeof e.stat === 'object') for (const [k, v] of Object.entries(e.stat)) { const x = num(v); if (x > 0 && !bai) L2.push('+' + x + ' ' + (LC_CS[k] || k)); else if (x < 0) H.push('−' + Math.abs(x) + ' ' + (LC_CS[k] || k)); }
if (typeof e.tu_vi === 'number' && e.tu_vi > 0 && !bai) { const y = e.tu_vi * 2; if (L2 !== R.hai && L2.length !== undefined) { L2.push(tvTxt(y)); if (!bo) R.nam += y; } if (y >= 2) R.big = true; }
if ('tu_luyen' in e && !bai) { const t = typeof e.tu_luyen === 'object' && e.tu_luyen ? e.tu_luyen : { nam: e.tu_luyen }; const x = (Number(t.nam) || 0) * (Number(t.he_so) || 1); if (x > 0) { L2.push(tvTxt(x)); if (!bo) R.nam += x; if (x >= 2) R.big = true; } }
if ('tam_ma' in e) { const x = num(e.tam_ma); if (x < 0 && !bai) { L2.push('−' + Math.abs(x) + ' tâm ma'); if (x <= -3) R.big = true; } else if (x > 0) H.push('+' + x + ' tâm ma'); }
if ('tho_nguyen' in e) { const x = num(e.tho_nguyen); if (x > 0 && !bai) { L2.push('+' + x + ' năm thọ'); R.big = true; } else if (x < 0) H.push('−' + Math.abs(x) + ' năm thọ'); }
if ('burn_lifespan' in e) H.push('đốt ' + num(e.burn_lifespan) + ' năm thọ');
if ('khi_van' in e) { const x = num(e.khi_van); if (x > 0 && !bai) { L2.push('+' + x + ' khí vận'); R.big = true; } else if (x < 0) H.push('−' + Math.abs(x) + ' khí vận'); }
if ('co_duyen_binh_canh' in e && !bai) { L2.push('phá bình cảnh'); R.big = true; }
if ('tieu_canh_gioi' in e && num(e.tieu_canh_gioi) > 0 && !bai) { L2.push('+' + num(e.tieu_canh_gioi) + ' tiểu cảnh giới'); R.big = true; }
if ('linh_ngo' in e && !bai) { L2.push('ngộ ' + (safe(() => ct.items.get(e.linh_ngo)?.ten, null) || 'công pháp')); R.big = true; }
if ('dao_tam' in e) { const x = num(e.dao_tam); if (x > 0 && !bai) { L2.push('+' + x + ' đạo tâm'); if (x >= 3) R.big = true; } else if (x < 0) H.push('−' + Math.abs(x) + ' đạo tâm'); }
for (const [k, ten] of [['danh_vong', 'danh vọng'], ['cong_hien', 'cống hiến'], ['kinh_nghiem_nghe', 'kinh nghiệm kỹ nghệ']]) if (k in e && !bai) { const x = num(Array.isArray(e[k]) ? e[k][1] : e[k]); if (x > 0) L2.push('+' + x + ' ' + ten); }
if ('nghiep' in e) { const x = num(e.nghiep); if (x > 0) H.push('+' + x + ' nghiệp'); }
if (('start_chain' in e || 'advance_chain' in e) && !bai) L2.push('🔗 chuỗi sự kiện');
if (bo) R.big = big0;
for (const k of ['success', 'partial', 'effects', 'then', 'else']) if (Array.isArray(e[k])) di(e[k], bai, dk ? true : inT ? 'T' : false);
if (Array.isArray(e.failure)) di(e.failure, true, dk ? true : false); } };
di(o && o.effects); di(o && o.success); di(o && o.partial); di(o && o.failure, true);
const uniq = (L) => [...new Set(L)].slice(0, 4);
const loi = uniq(R.loi); const loiT = uniq(R.loiT); const hai = uniq(R.hai); const danh = R.danh[0] || null; const xau = rl && rl !== 'an_toan' && rl !== 'ngang_suc'; const manh = danh && ((danh.cg !== null && danh.cg > cg) || xau);
let tangD = null; if (R.tang.length) { const sub = []; for (const sc of R.tang.slice(0, 2)) for (const ch of (sc.choices || []).slice(0, 8)) { const x = safe(() => phanLoaiLC(ct, ch, vars, cg, true, null, def, (dep || 0) + 1), null); if (x) sub.push(x); }
const tot = sub.find((x) => x.tier === 'kc') || sub.find((x) => x.tier === 'loi'); const xa = sub.find((x) => x.tier === 'hai' || x.tier === 'danhManh') || sub.find((x) => x.danh); const tx = (x) => String(x.dong[0][1]).replace(/^(💎|🎁|⚔️|⚠️|○|▸)\s*/, '');
if (sub.length) tangD = [xa && (xa.tier === 'hai' || xa.tier === 'danhManh') ? 'hai' : tot ? (tot.tier === 'kc' ? 'kc' : 'loi') : 'trong', '▸ Mở tiếp ' + sub.length + ' lựa chọn' + (tot ? ': tốt nhất ' + tx(tot) : '') + (xa ? (tot ? ' · ' : ': ') + 'xấu nhất ' + tx(xa) : '')]; }
let tier = R.big ? 'kc' : (loi.length || loiT.length) ? 'loi' : danh ? (manh ? 'danhManh' : 'danh') : hai.length ? 'hai' : 'trong'; if (tier === 'trong' && tangD && tangD[0] !== 'trong') tier = tangD[0];
const ic = (tier === 'kc' ? '💎' : tier === 'loi' ? '🎁' : tier.startsWith('danh') ? '⚔️' : tier === 'hai' ? '⚠️' : '○') + (danh && !tier.startsWith('danh') ? '⚔️' : '') + (hai.length && (tier === 'kc' || tier === 'loi') ? '⚠️' : '');
const dong = [];
if (loi.length) dong.push([R.big ? 'kc' : 'loi', (R.big ? '💎 ' : '🎁 ') + loi.join(' · ')]);
if (loiT.length) dong.push([R.big && !loi.length ? 'kc' : 'loi', (R.big && !loi.length ? '💎 ' : '🎁 ') + loiT.join(' · ') + ' nếu thắng', 'T']);
if (danh) dong.push([manh ? 'danhManh' : 'danh', '⚔️ ' + (danh.muc === 'tinh_anh' ? 'đầu đàn ' : '') + danh.ten + (danh.cg !== null ? ' · ' + (realmName(danh.cg, 0) || '').replace(/ Sơ kỳ$/, '') : '') + (xau ? ' · ' + (RUI_TEN[rl] || rl) : manh ? ' · mạnh hơn bạn' : rl === 'an_toan' ? ' · dễ thắng' : ' · vừa sức') + (R.luot > 1 ? ' · tốn ' + R.luot + ' lượt' : '') + (R.roi ? ' · đồ rơi' + (R.roi > 1 ? ' ×' + String(R.roi).replace('.', ',') : '') : '')]);
if (tangD && tangD[0] !== 'trong') dong.push(tangD);
if (hai.length) dong.push(['hai', '⚠️ ' + hai.join(' · ')]);
if (!dong.length) dong.push(['trong', '○ Không được gì đáng kể', 'rong']);
if (R.dk && !gon) dong.push(['trong', '· tùy điều kiện']);
return { tier, ic, dong, manh: !!manh, danh: !!danh, nam: R.nam };
}
const RUI_MAU = { an_toan: '#3d8a4a', ngang_suc: '#a8851f', hiem: '#c4472c', tu_dia: '#6a1b7a' };
const hoaDau = (s) => String(s).replace(/^((?:💎|🎁|⚔️|⚠️|○|▸|·)\s*)?(\p{Ll})/u, (m, a, c) => (a || '') + c.toUpperCase());
const RUI_TEN = { an_toan: 'dễ thắng', ngang_suc: 'thắng được, mang thương', hiem: 'khó thắng', tu_dia: 'tử địa', unknown: 'chưa dò được sức địch' };
const segHL = (txt, mau, maxMon, f) => { f = f || document.createDocumentFragment(); let mon = 0, du = 0, suf = ''; const out = [];
for (const x of String(txt).split(' · ')) { const m = x.match(/^(.*?)⟦(\d+)\|(\d)⟧(.*)$/);
if (!m) { out.push([x, mau]); continue; } let ten = m[4]; if (/ nếu thắng$/.test(ten)) { ten = ten.replace(/ nếu thắng$/, ''); suf = ' nếu thắng'; }
if (maxMon && ++mon > maxMon) { du++; continue; } const ph = +m[2]; out.push([m[1] + (m[3] === '1' ? '輪 ' : '') + ten, ph >= 2 ? 'var(--pham-' + Math.min(8, ph) + ',' + mau + ')' : mau, ph >= 5]); }
if (du) out.push(['+' + du, mau]); if (suf) out[out.length - 1][0] += suf;
out.forEach((o, i) => { if (i) f.append(el('span', 'color:#9a8f80', ' · ')); f.append(el('span', 'color:' + o[1] + (o[2] ? ';font-weight:700' : ''), o[0])); }); return f; };
const nodeLC = (pl, p, rui) => { const box = el('div', 'display:grid;gap:2px'); for (const [t, x] of pl.dong) { const d = el('div', 'font-weight:600;color:' + LC_MAU[t][2]); segHL(x, LC_MAU[t][2], 0, d); box.append(d); }
if (pl.nam > 0) box.append(el('div', S.sub, '⏳ tu vi ≈ ' + Math.round(pl.nam * 10) / 10 + ' năm tu luyện'));
if (rui && RUI_TEN[rui] && !pl.dong.some((d) => /^danh/.test(d[0]))) box.append(el('div', 'font-weight:600;color:' + (rui === 'hiem' || rui === 'tu_dia' ? '#b8322a' : rui === 'an_toan' ? '#2f7a3a' : '#c46a16'), '⚔️ Game chấm: ' + RUI_TEN[rui]));
if (p) box.append(el('div', 'font-weight:600' + (p.bai >= 0.3 ? ';color:#b8322a' : ''), '✅ ' + Math.round(p.ok * 100) + '% · ◐ ' + Math.round(p.mot * 100) + '% · ❌ ' + Math.round(p.bai * 100) + '%')); return box; };
const bigOfChoiceTT = (ct, c) => { BIG_TT = tanThuOn(); try { return bigOfChoice(ct, c); } finally { BIG_TT = false; } };
const bigOfEffects = (ct, list, out) => { for (const e of list || []) { if (!e || typeof e !== 'object') continue;
const n = (v) => (typeof v === 'number' ? v : typeof v === 'object' && v ? Number(v.so ?? v.gia_tri ?? v.muc ?? NaN) : NaN);
if ('tam_ma' in e) { const x = n(e.tam_ma); if (x <= (BIG_TT ? -1 : -3)) out.add('−' + Math.abs(x) + ' tâm ma'); else if (x >= 5) out.add('⚠ +' + x + ' tâm ma'); }
if ('tho_nguyen' in e) { const x = n(e.tho_nguyen); if (x > 0) out.add('+' + x + ' năm thọ'); else if (x <= -10) out.add('⚠ −' + Math.abs(x) + ' năm thọ'); }
if ('burn_lifespan' in e) out.add('⚠ đốt ' + n(e.burn_lifespan) + ' năm thọ');
if ('khi_van' in e) { const x = n(e.khi_van); if (x >= 1) out.add('+' + x + ' khí vận'); else if (x <= -1) out.add('⚠ −' + Math.abs(x) + ' khí vận'); }
if ('co_duyen_binh_canh' in e) out.add('phá bình cảnh (khi đang chạm)');
if ('tu_luyen' in e) { const t = typeof e.tu_luyen === 'object' && e.tu_luyen ? e.tu_luyen : { nam: e.tu_luyen }; const x = (Number(t.nam) || 0) * (Number(t.he_so) || 1); if (x >= (BIG_TT ? 0.2 : 1)) out.add('tu luyện ~' + Math.round(x * 10) / 10 + ' năm'); }
if (typeof e.tu_vi === 'number' && e.tu_vi * 2 >= (BIG_TT ? 0.1 : 1)) out.add('tu vi ≈ ' + Math.round(e.tu_vi * 20) / 10 + ' năm tu luyện');
if ('tieu_canh_gioi' in e && n(e.tieu_canh_gioi) > 0) out.add('+' + n(e.tieu_canh_gioi) + ' tiểu cảnh giới');
if ('linh_ngo' in e) out.add('ngộ ' + (safe(() => ct.items.get(e.linh_ngo)?.ten, null) || 'công pháp'));
if ('y_canh' in e) out.add('+ý cảnh');
if ('dao_tam' in e) { const x = n(e.dao_tam); if (x >= (BIG_TT ? 1 : 3)) out.add('+' + x + ' đạo tâm'); }
for (const key of ['add_item', 'roi_quy']) if (key in e) { const id = typeof e[key] === 'string' ? e[key] : e[key] && e[key].id; if (typeof id === 'string' && !id.includes('{')) { const it = safe(() => ct.items.get(id), null); if (it && (it.pham_cap ?? 0) >= (BIG_TT ? 0 : 5)) out.add(it.ten + (PHAM[it.pham_cap] ? ' (' + PHAM[it.pham_cap] + ')' : '')); } else if (BIG_TT && (typeof id === 'string' || key === 'roi_quy')) out.add('🎁 đồ ngẫu nhiên'); }
if (BIG_TT && 'linh_thach' in e) { const x = n(e.linh_thach); if (x >= 1) out.add('+' + num(x) + ' linh thạch'); }
for (const k of ['success', 'failure', 'partial', 'effects', 'then', 'else']) if (Array.isArray(e[k])) bigOfEffects(ct, e[k], out); } return out; };
const bigOfChoice = (ct, c) => { const s = new Set(); for (const k of ['effects', 'success', 'partial']) bigOfEffects(ct, c && c[k], s); const fail = bigOfEffects(ct, c && c.failure, new Set());
return [...s, ...[...fail].filter((x) => x.startsWith('⚠')).map((x) => x + ' nếu bại')]; };
const bigOfEnc = (ct, def) => { if (!def) return []; if (BIG_CACHE.has(def.id)) return BIG_CACHE.get(def.id); const s = new Set(); const seen = new WeakSet();
const walk = (o, d) => { if (!o || typeof o !== 'object' || d > 6 || seen.has(o)) return; seen.add(o); if (typeof o.text === 'string' && (o.effects || o.success)) for (const x of bigOfChoice(ct, o)) if (!x.startsWith('⚠')) s.add(x); for (const v of Array.isArray(o) ? o : Object.values(o)) walk(v, d + 1); };
walk(def.choices, 0); walk(def.scenes, 0);
let l = [...s]; for (const pre of ['tu vi ≈ ', 'tu luyện ~']) { const xs = l.filter((x) => x.startsWith(pre)); if (xs.length > 1) { const best = xs.reduce((p, q) => (parseFloat(q.slice(pre.length)) > parseFloat(p.slice(pre.length)) ? q : p)); l = l.filter((x) => !x.startsWith(pre) || x === best); } }
const r = l.slice(0, 4); BIG_CACHE.set(def.id, r); return r; };
const choiceDefs = (def) => { const out = []; const seen = new WeakSet(); const walk = (o, d) => { if (!o || typeof o !== 'object' || d > 6 || seen.has(o)) return; seen.add(o);
if (typeof o.text === 'string' && (o.effects || o.success || o.failure || o.check)) out.push({ o, re: new RegExp('^' + o.text.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\\?\{[^}]*\\?\}/g, '.+') + '$') });
for (const v of Array.isArray(o) ? o : Object.values(o)) walk(v, d + 1); }; walk(def.choices, 0); walk(def.scenes, 0); return out; };
const manh = (x) => !/^(−[34] tâm ma|tu vi ≈ [0-2](\.\d)? năm|tu luyện ~[0-2](\.\d)? năm)/.test(x);
const kiemSuKienLon = () => { if (CFG.suKienLon === false) return; const ctx = ctxNow(); if (!ctx) return; const run = ctx.run; if (run.realmTrip || run.active || run.tran) return;
const tam = safe(() => C('kernel/realms').CANH_GIOI[run.nhanVat.canhGioi].tamDiLai, null); const W = ctx.world || safe(() => TT.game.readCtx().world, null);
for (const n of Object.values(run.nodes || {})) { if (!n || !n.encounter || (n.hetHanNam !== undefined && n.hetHanNam <= run.nam)) continue;
if (!(W && W.distance && typeof tam === 'number' && safe(() => W.distance(run.viTri, n.slot) <= tam, false))) continue;
const def = safe(() => ctx.content.encounters.get(n.encounter), null); const big = bigOfEnc(ctx.content, def).filter(manh); if (!big.length) continue; const ty = travelY(ctx, n.slot);
notify('hen', 'sklon|' + n.slot + '|' + n.encounter, '💎 ' + (def.ten || 'Sự kiện') + ' ở ' + placeName(ctx, n.slot), 'Có thể được: ' + big.join(', ') + (ty !== null ? ' · ' + diMat(ty) : '') + (n.hetHanNam ? ' · còn ' + yrs(n.hetHanNam - run.nam) : '') + '. Kết quả còn tùy lựa chọn và may rủi.', { slot: n.slot, het: n.hetHanNam ?? null, lv: 'vang', noi: [{ slot: n.slot, enc: n.encounter }] }); } };
const TIM_LOAI = [['all', 'Tất cả'], ['mon', '🎒 Món'], ['bo', '🧩 Bộ đồ'], ['sk', '❗ Sự kiện'], ['phai', '🏯 Tông môn · Hệ phái'], ['noi', '📍 Nơi · Bí cảnh'], ['tong', '👤 Người'], ['quai', '👹 Quái'], ['don', '📜 Đơn phương']];
const TIM_GOI = [['❗ Sự kiện sắp tới', 'sk', '', 'sap'], ['🏯 Tông môn tuyển đồ', 'phai', '', 'tuyen'], ['☯ Hệ phái', 'phai', '', 'he'], ['💊 Đan dược', 'mon', '', 'dan_duoc'], ['🌿 Linh dược', 'mon', '', 'linh_duoc'], ['📜 Công pháp', 'mon', '', 'cong_phap'], ['🌀 Bí cảnh', 'noi', 'bí cảnh', '']];
const TIM = { q: lsGet('timQ', ''), loai: lsGet('timLoai', 'all'), loc: '', mo: '', pham: 0, hop: false, ban: false, he: '', toi: false, ve: () => {} };
let TIM_LOAI_MON = null; const timLoaiMon = (ctx) => { if (TIM_LOAI_MON) return TIM_LOAI_MON; const c = new Map(); for (const it of ctx.content.items.values()) if (it.loai && it.loai !== 'don_phuong') c.set(it.loai, (c.get(it.loai) || 0) + 1); const UT = ['dan_duoc', 'linh_duoc', 'cong_phap', 'phap_khi', 'phu_luc', 'tran_ban', 'nguyen_lieu', 'yeu_tai', 'trung_thu'];
TIM_LOAI_MON = [...c.entries()].sort((a, b) => ((UT.indexOf(a[0]) + 1 || 99) - (UT.indexOf(b[0]) + 1 || 99)) || b[1] - a[1]).map((x) => x[0]); return TIM_LOAI_MON; };
const TIM_HE = [['kim', 'Kim'], ['moc', 'Mộc'], ['thuy', 'Thủy'], ['hoa', 'Hỏa'], ['tho', 'Thổ'], ['loi', 'Lôi'], ['bang', 'Băng'], ['phong', 'Phong'], ['am', 'Ám'], ['vo_sac', 'Vô sắc']];
const timLocMon = () => !!(TIM.loc || TIM.pham || TIM.hop || TIM.ban || TIM.he || TIM.toi);
const timDa = () => lsGet('timDa', []);
const ghiDa = (q) => { q = String(q || '').trim(); if (q.length < 2) return; lsSet('timDa', [q].concat(timDa().filter((x) => x !== q)).slice(0, 5)); };
let NORM_ITEM = null; const nItem = (ctx, it) => { if (!NORM_ITEM) NORM_ITEM = new Map(); let v = NORM_ITEM.get(it.id); if (v === undefined) { v = norm(it.ten); NORM_ITEM.set(it.id, v); } return v; };
const khop = (n, q) => khopTen(n, q);
const sapXep = (arr) => arr.sort((a, b) => b.d - a.d || a.ten.localeCompare(b.ten, 'vi'));
const CDU_STAT = { than_thuc: 'thần thức', can_cot: 'căn cốt', ngo_tinh: 'ngộ tính', dao_tam: 'đạo tâm', khi_van: 'khí vận', mi_luc: 'mị lực', toc_do: 'tốc độ' };
let CDU = null; const cdItem = (it) => { if (!CDU) CDU = new Map(); let v = CDU.get(it.id); if (v) return v; const L = []; const a = (l, w) => L.push([l, w]);
for (const e of Array.isArray(it.dung) ? it.dung : []) { if (!e || typeof e !== 'object') continue;
if (Number(e.tho_nguyen) > 0) a('+' + e.tho_nguyen + ' năm thọ', 'tăng thọ thọ nguyên kéo dài tuổi thọ');
if (Number(e.tam_ma) < 0) a('giảm ' + (-e.tam_ma) + ' tâm ma', 'giảm tâm ma trừ tâm ma định tâm');
if (e.heal || e.injury) a('chữa thương', 'chữa thương trị thương hồi phục');
if (e.heal_breakthrough_scar) a('chữa vết thương đột phá', 'chữa thương vết thương đột phá');
if (e.pha_binh_canh) a('phá bình cảnh', 'phá bình cảnh ' + tenCG(e.pha_binh_canh.canh_gioi ?? 0));
if (e.tu_vi || e.tu_luyen) a('tăng tu vi', 'tu luyện tăng tu vi tu vi');
if (e.stat) a('tăng ' + Object.keys(e.stat).map((k) => CDU_STAT[k] || k.replace(/_/g, ' ')).join(', '), 'tăng chỉ số ' + Object.keys(e.stat).map((k) => CDU_STAT[k] || k.replace(/_/g, ' ')).join(' '));
if (e.dao_tam) a('tăng đạo tâm', 'tăng đạo tâm');
if (e.heal_cell || e.unlock_cell || e.recolor_cell) a('kinh mạch', 'kinh mạch thông mạch tẩy tủy');
if (e.duong_pham) a('dưỡng phẩm', 'dưỡng phẩm');
if (e.dinh_nhan || e.hoi_nhan) a('giữ nhan sắc', 'nhan sắc trẻ lại dung nhan');
if (e.dung_truyen_tong_phu) a('truyền tống', 'truyền tống dịch chuyển về');
if (e.tranh_hiem || e.do_duong) a('đi đường an toàn', 'tránh hiểm dò đường đi đường'); }
const tr = it.tran; if (tr && typeof tr === 'object') { if (tr.khi_huyet) a('hồi máu trong trận', 'hồi máu khí huyết trong trận'); if (tr.linh_luc) a('hồi linh lực', 'hồi linh lực trong trận'); if (tr.bao_phat || tr.thuong_the) a('bạo phát', 'bạo phát tăng sát thương'); if (tr.khong_che || tr.chieu) a('khống chế', 'khống chế phong ấn'); if (tr.thuan) a('hộ thân', 'thuẫn hộ thân phòng thủ'); if (tr.bo_chay) a('độn thoát', 'bỏ chạy độn thoát trốn'); }
const dp = it.dot_pha; if (dp && typeof dp === 'object') a('đột phá' + (dp.canh_gioi != null ? ' ' + tenCG(dp.canh_gioi) : '') + (dp.ti_le ? ' +' + Math.round(dp.ti_le * 100) + '%' : ''), 'đột phá tăng tỉ lệ đột phá lên ' + (dp.canh_gioi != null ? tenCG(dp.canh_gioi) : ''));
if (it.tu_luyen && typeof it.tu_luyen === 'object') a('tu luyện nhanh hơn', 'tu luyện tăng tốc tu luyện tu vi ' + tenCG(it.tu_luyen.canh_gioi ?? 0));
const bd = it.bi_dong; if (bd && typeof bd === 'object') { if (bd.khang_tam_ma) a('kháng tâm ma', 'kháng tâm ma giảm tâm ma'); if (bd.dot_pha) a('đột phá (bị động)', 'đột phá tăng tỉ lệ đột phá'); if (bd.khi_huyet) a('tăng khí huyết', 'tăng khí huyết máu'); if (bd.ho_the) a('hộ thể', 'hộ thể phòng thủ'); }
v = { l: L.map((x) => x[0]).slice(0, 2).join(', '), n: norm(L.map((x) => x[0] + ' ' + x[1]).join(' ')) }; CDU.set(it.id, v); return v; };
const khopCdu = (it, q) => { if (!q || q.length < 3 || cdTat('tim')) return null; const v = cdItem(it); if (!v.n) return null; const qw = q.split(/\s+/).filter(Boolean); const w = v.n.split(/\s+/);
return v.n.includes(q) || qw.every((x) => w.some((y) => y === x || (x.length >= 4 && y.startsWith(x)))) ? v.l : null; };
function timMon(ctx, q, loc, max, f) {
const nv = ctx.run.nhanVat; const tui = nv.tuiDo || {}; const out = []; const cg = nv.canhGioi || 0;
const qRaw = String(TIM.q || '').toLowerCase().normalize('NFC').trim(); const coDau = !!q && qRaw !== q && qRaw.length >= 2;
for (const it of ctx.content.items.values()) { if (it.loai === 'don_phuong') continue; if (loc && it.loai !== loc) continue; if (loc && !q && !(f && f.pham) && (it.canh_gioi || 0) > cg + 1) continue;
if (f) { if (f.pham && (it.pham_cap || 0) !== f.pham) continue; if (f.hop) { const ic = it.canh_gioi ?? it.tu_luyen?.canh_gioi ?? it.dot_pha?.canh_gioi; if (typeof ic !== 'number' || ic < cg - 1 || ic > cg + 1) continue; }    if (f.ban && !(SHOP.idx && SHOP.idx.get(it.id))) continue; if (f.he && !(Array.isArray(it.he) && it.he.includes(f.he))) continue; if (f.toi && !hopToi(ctx, it)) continue; }
let k = khop(nItem(ctx, it), q); let cdu = null; if (!k && q) { cdu = safe(() => khopCdu(it, q), null); if (cdu) k = 2; } if (!k && q && q.length >= 4 && norm(it.mo_ta || '').includes(q)) k = 0.5; if (!k) continue;
const uu = !q || cdu ? 0 : coDau ? (String(it.ten).toLowerCase().normalize('NFC').includes(qRaw) ? 15 : 0) : (norm(loaiName(it.loai)).startsWith(q.split(' ')[0]) ? 15 : 0);
out.push({ ten: it.ten, d: k * 10 + uu + (tui[it.id] ? 5 : 0) + (CFG.watch.includes(it.id) ? 3 : 0), it, cdu }); }
return sapXep(out).slice(0, max);
}
function timQuai(ctx, q, max) { const out = []; for (const en of ctx.content.enemies.values()) { const k = khop(norm(en.ten), q); if (k && q) out.push({ ten: en.ten, d: k * 10 - Math.abs((en.canh_gioi || 0) - (ctx.run.nhanVat.canhGioi || 0)), en }); } return sapXep(out).slice(0, max); }
let BO_TD = null;
const boTienDo = (ctx) => { const nv = ctx.run.nhanVat; const k = ctx.run.nam + '|' + safe(() => (nv.kinhMach.manh || []).map((x) => (x && (x.id || x.item)) || '').join(','), ''); if (BO_TD && BO_TD.k === k) return BO_TD.m;
const m = new Map(); safe(() => { const km = fn('character/kinh_mach', 'tinhKinhMach')(nv, ctx.content); for (const x of fn('character/itemSet', 'setProgress')(km.manh.filter((y) => y && y.thong), ctx.content) || []) m.set(x.setId, x); }); BO_TD = { k, m }; return m; };
const boNhan = (ctx, id, td) => { const sid = safe(() => ctx.content.setOfItem && ctx.content.setOfItem.get(id), null); const B = sid ? ctx.content.itemSets.get(sid) : null; if (!B) return null; const p = (td || boTienDo(ctx)).get(sid); return { B, k: p ? p.count : 0, n: B.mon.length }; };
const boTag = (ctx, id, td) => { const b = boNhan(ctx, id, td); if (!b) return null; const t = el('span', 'cursor:pointer;text-decoration:underline;color:var(--chu-do,#7a1f1a);margin-left:6px;white-space:nowrap;' + F(12), 'Bộ ' + b.k + '/' + b.n);
t.onclick = (e) => { e.stopPropagation(); TIM.loai = 'bo'; TIM.q = itemName(ctx, id); lsSet('timLoai', 'bo'); lsSet('timQ', TIM.q); for (const st of TIM_ST) safe(() => { st.inp.value = TIM.q; }); act('xem bộ'); for (const l of [...LIVE]) safe(() => l.open && l.open('tim', 'tk')); TIM.ve(); }; return t; };
const boTier = () => safe(() => { const P = globalThis.__tuTienPatch && globalThis.__tuTienPatch['hud/ui/ItemSetInfo']; const f = P ? P[1]()[P[0].split(',').indexOf('itemSetTierLines')] : null; return typeof f === 'function' ? f : null; }, null);
const boNguon = (ctx, id) => { const ct = ctx.content; const nam = ctx.run.nam; const out = []; const wb = whereBuyNode(ctx, id, 3); if (wb) out.push(wb);
let nA = 0; for (const v of AUC.cache.values()) if (v.nam + 1 > nam && (v.lots || []).includes(id) && nA++ < 3) out.push(line('🔨 Đấu giá ' + placeName(ctx, v.slot) + ' · ' + (v.nam > nam ? 'mở năm ' + fl(v.nam) + ', còn ' + yrs(v.nam - nam) : 'đang mở') + ' · ' + diMat(travelY(ctx, v.slot)), goBtn(ctx, v.slot)));
const qu = new Map(); const sk = new Set(); let kho = false, luyen = false;
for (const s of srcMap(ctx).get(id) || []) { const fr = String(s.from || ''); if (s.kind === 'sect_treasury') kho = true; else if (s.kind === 'recipe') luyen = true;
for (const m of fr.matchAll(/enemy\.[a-z0-9_]+/g)) { const e = ct.enemies.get(m[0]); if (e && !qu.has(e.ten)) qu.set(e.ten, { cg: e.canh_gioi || 0, hiem: /rare|ngon/.test(s.kind + fr) }); }
for (const m of fr.matchAll(/ev\.[a-z0-9_]+/g)) { const e = ct.encounters.get(m[0]); if (e && e.ten) sk.add(sachT(String(e.ten)).replace(/\{[^}]*\}/g, '…')); } }
if (!kho && /^tong_mon:/.test(String(safe(() => ct.items.get(id).thuoc, '') || ''))) kho = true;
if (kho) out.push(line('🏯 Bảo khố tông môn: đổi bằng cống hiến' + (ctx.run.tongMon ? '' : ' (bạn chưa vào tông)')));
if (qu.size) out.push(line('⚔ Quái rơi: ' + [...qu].slice(0, 4).map(([t, x]) => t + ' (' + realmName(x.cg, 0).replace(/ Sơ kỳ$/, '') + (x.hiem ? ', hiếm' : '') + ')').join(' · ') + (qu.size > 4 ? ' · +' + (qu.size - 4) + ' loài' : '')));
if (sk.size) out.push(line('📜 Sự kiện: ' + [...sk].slice(0, 3).join(' · ')));
if (luyen) out.push(line('🔥 Luyện chế được'));
if (!out.length) out.push(el('div', S.sub, 'Chưa thấy nguồn kiếm (có thể chỉ ra ngẫu nhiên).')); return out; };
const boTheo = (B, thieu) => { CFG.boTheo = CFG.boTheo || {}; const on = !!CFG.boTheo[B.id]; if (on) { delete CFG.boTheo[B.id]; CFG.watch = CFG.watch.filter((id) => !B.mon.includes(id)); } else { CFG.boTheo[B.id] = 1; for (const id of thieu) if (!CFG.watch.includes(id)) CFG.watch.unshift(id); CFG.watch = CFG.watch.slice(0, 20); }
saveCfg(); AUC.sig = ''; act('theo dõi bộ ' + B.id); toast(on ? 'Thôi theo dõi bộ ' + B.ten + '.' : '⭐ Theo dõi bộ: ' + thieu.length + ' món còn thiếu vào Canh đồ, Mèo báo khi đấu giá hay quái mang món.'); };
const boRows = (ctx, q) => { const ct = ctx.content; if (!ct.itemSets || !ct.itemSets.size) return [el('div', S.sub, 'Bản game này chưa có bộ đồ.')]; const tui = ctx.run.nhanVat.tuiDo || {}; const td = boTienDo(ctx); const seen = new Set(safe(() => TT.state().meta.itemSetsSeen, null) || []); const theo = CFG.boTheo || {};
if (!SHOP.idx && !SHOP.busy) safe(() => buildShopIndex(ctx, () => TIM.ve()));
const L = []; for (const B of ct.itemSets.values()) { const p = td.get(B.id); const lap = new Set(p ? p.members : []); const co = B.mon.filter((id) => lap.has(id) || tui[id] > 0).length; const lo = seen.has(B.id) || !!CFG.heLo;
const khop = q ? (lo && (norm(B.ten).includes(q) || B.mon.some((id) => norm(itemName(ctx, id)).includes(q)))) || B.mon.some((id) => (lap.has(id) || tui[id] > 0) && norm(itemName(ctx, id)).includes(q)) : (co > 0 || !!theo[B.id]);
if (khop) L.push({ B, lap, co, lo }); }
L.sort((a, b) => (!!theo[b.B.id] - !!theo[a.B.id]) || (b.lap.size / b.B.mon.length) - (a.lap.size / a.B.mon.length) || b.co - a.co);
if (!L.length) return [el('div', S.sub + ';padding:6px 2px', q ? 'Không thấy bộ nào khớp.' + (CFG.heLo ? '' : ' Bộ game chưa hé chỉ tìm được khi bật 🔮 Hé lộ.') : 'Bạn chưa có món nào thuộc bộ. Gõ tên món hoặc tên bộ để tìm.')];
const tier = boTier();
return L.slice(0, 30).map(({ B, lap, co, lo }) => { const n = B.mon.length; const k = lap.size; const thieu = B.mon.filter((id) => !lap.has(id) && !(tui[id] > 0));
const mo = (k >= n ? '🟢 Đủ bộ, đang được thưởng' : thieu.length ? 'Còn thiếu ' + thieu.length + ' món' + (co > k ? ' · ' + (co - k) + ' món trong túi chưa lắp' : '') : 'Có đủ món, lắp vào kinh mạch đã thông là tính') + (theo[B.id] ? ' · ⭐ đang theo dõi' : '');
const nut = btn(theo[B.id] ? '⭐' : '☆', () => { boTheo(B, thieu); TIM.ve(); }, 'nut-nho'); nut.title = 'Theo dõi bộ: đưa món còn thiếu vào Canh đồ';
return hangKQ('🧩 ' + (lo ? 'Bộ ' + B.ten : 'Bộ chưa hé') + ' (' + k + '/' + n + ')', mo, [nut], () => { const d = el('div', 'display:grid;gap:3px;padding-left:4px');
if (lo) { if (B.mo_ta) d.append(el('div', S.sub + ';font-style:italic', B.mo_ta)); for (const [bac, eff] of Object.entries(B.bac || {})) { const ls = tier ? safe(() => tier(eff), []) || [] : []; d.append(el('div', S.txt + (k >= Number(bac) ? ';color:' + MUC.xanh + ';font-weight:700' : ''), (k >= Number(bac) ? '✓ ' : '· ') + 'Đủ ' + bac + ' món: ' + (ls.join(' · ') || 'có thưởng'))); } }
for (const id of B.mon) { const da = lap.has(id); const tuiCo = tui[id] > 0; const biet = lo || da || tuiCo;
d.append(line((da ? '✓ ' : tuiCo ? '🎒 ' : '✗ ') + (biet ? itemName(ctx, id) : '???') + (da ? ' · đã lắp' : tuiCo ? ' · có trong túi, lắp vào kinh mạch đã thông là tính' : ' · còn thiếu'), null, da ? MUC.xanh : tuiCo ? null : MUC.do));
if (!da && !tuiCo) { if (lo) for (const x of boNguon(ctx, id)) { x.style.paddingLeft = '14px'; d.append(x); } else d.append(el('div', S.sub + ';padding-left:14px', 'Bật 🔮 Hé lộ để xem tên món và chỗ kiếm.')); } }
d.append(el('div', S.sub, 'Game chỉ tính món lắp ở kinh mạch đã thông, món nằm trong túi không tính.')); return d; }); }); };
function timDon(ctx, q, max) { const out = []; const m = ctx.content.donPhuong; if (!m || !q) return out;
for (const d of m.values()) { const ra = itemName(ctx, d.ra); const k = Math.max(khop(norm(d.ten || ''), q), khop(norm(ra), q)); if (k) out.push({ ten: d.ten || ra, d: k * 10, dp: d, ra }); } return sapXep(out).slice(0, max); }
function timNoi(ctx, q, max) { const out = []; const seen = new Set(); if (!q) return out;
for (const s of safe(() => ctx.world.slotsNear(ctx.run.viTri, 1e9), []) || []) { const t = placeName(ctx, s.id); if (seen.has(t) || !visible(ctx, s.id)) continue;
const loai = norm(String(safe(() => ctx.world.info(s.id)?.diaDanh?.loai, '') || '').replace(/_/g, ' ')); const k = Math.max(khop(norm(t), q), q.length > 2 && loai.includes(q) ? 1 : 0);
if (k) { seen.add(t); const ty = travelY(ctx, s.id); out.push({ ten: t, d: k * 10 - Math.min(9, (ty ?? 50) / 5), slot: s.id }); } } return sapXep(out).slice(0, max); }
function timTong(ctx, q, loc, max) { const out = []; const W = C('world/faction'); const nam = ctx.run.nam; const td = new Map();
for (const e of ctx.run.theGioi?.dangDien || []) if (e.id === 'world.tong_mon_tuyen_do' && e.slot) td.set(e.slot, e);
if (false) for (const sl of ctx.world.slots || []) { const inf = safe(() => (ctx.world.info(sl.id).diaDanh?.loai === 'tong_mon' ? W.sectInfo(ctx, sl.id) : null), null); const p = inf?.place; if (!p || (p.an && !CFG.heLo)) continue;
if (loc === 'tuyen' && !td.get(sl.id)) continue; const k = khop(norm(p.ten + ' ' + (p.phai || '')), q); if (!k && q) continue;
out.push({ ten: p.ten, d: k * 10 + (td.get(sl.id) ? 5 : 0), slot: sl.id, ma: inf.evil || p.chinh_ma === 'ma', td: td.get(sl.id), nam }); }
if (q && loc !== 'tuyen') for (const [id, n] of Object.entries(ctx.run.npc || {})) { const ten = n.ten || safe(() => ctx.content.npc.get(id)?.ten, '') || ''; const k = khop(norm(ten), q); if (k) out.push({ ten, d: k * 10, npc: id, n }); }
return sapXep(out).slice(0, max); }
const sachT = (x) => String(x || '').replace(/<[^>]*>/g, '').replace(/[\ue000-\uf8ff]/g, '').trim();
const NOI_TEN = { thanh: 'thành', kinh_do: 'kinh đô', tran: 'trấn', thanh_tri: 'thành trì', hoang_da: 'hoang dã', son_thuy: 'sơn thủy', tong_mon: 'tông môn', bi_canh: 'bí cảnh', di_tich: 'di tích', lang: 'làng', bien: 'biển', pho_thi: 'phố thị', tin_nguong: 'nơi thờ' };
const KIND_TEN = { su_kien: 'sự kiện', chien_dau: 'phải đánh', cua_hang: 'cửa hàng', ky_ngo: 'kỳ ngộ', co_duyen: 'cơ duyên' };
let ENC_IDX = null; const encIdx = (ctx) => { if (ENC_IDX && ENC_IDX.c === ctx.content) return ENC_IDX.l; const l = [];
for (const d of ctx.content.encounters.values()) { if (!d || !d.ten || d.an) continue; const ten = sachT(String(d.ten)).replace(/\{[^}]*\}/g, '…'); l.push({ id: d.id, ten, n: norm(ten), d }); } ENC_IDX = { c: ctx.content, l }; return l; };
const tenCG = (cg) => String(realmName(cg, 0) || '').replace(/ Sơ kỳ$/, '');
const encMo = (ctx, d) => { const t = d.tags || {}; const cg = t.canh_gioi; const a = [];
if (Array.isArray(t.noi) && t.noi.length) a.push('gặp ở ' + t.noi.map((x) => NOI_TEN[x] || String(x).replace(/_/g, ' ')).join(', '));
if (Array.isArray(cg) && cg.length === 2) a.push(cg[0] === cg[1] ? tenCG(cg[0]) : tenCG(cg[0]) + ' – ' + tenCG(cg[1]));
const tc = d.requires && d.requires.gan_the_cuc; if (tc) a.push('chỉ khi có ' + (safe(() => ctx.content.theCuc.get(tc)?.ten, null) || tc));
if (d.limits && d.limits.hoi_chieu_nam) a.push('gặp lại sau ' + d.limits.hoi_chieu_nam + ' năm'); return a.join(' · '); };
const fl = (y) => Math.floor(y);
const namSk = (e, nam) => { if (e.cat) return ''; if (e.tu != null && e.tu > nam) return '⏳ bắt đầu năm ' + fl(e.tu) + ' (còn ' + yrs(e.tu - nam) + ')' + (e.den ? ' · hết ' + (e.uoc ? 'khoảng ' : '') + 'năm ' + fl(e.den) : '');
if (e.tu != null) return '🟢 đang diễn từ năm ' + fl(e.tu) + ' · hết năm ' + fl(e.den) + ' (còn ' + yrs(e.den - nam) + ')';
const h = e.den ?? e.hen; return h > nam ? '⌛ tới năm ' + fl(h) + ' (còn ' + yrs(h - nam) + ')' : 'đang diễn'; };
function timSk(ctx, q, loc, max) { const nam = ctx.run.nam; const out = []; const tg = ctx.run.theGioi || {}; const daEnc = new Set();
const push = (e) => { const k = e.dk || khop(norm(e.ten), q); if (!k && q) return; const moc = e.tu != null && e.tu > nam ? e.tu : (e.den ?? e.hen); if (loc === 'sap' && !(moc >= nam)) return;
const ty = !e.cat && e.slot ? travelY(ctx, e.slot) : null; const tre = ty !== null && ty > (e.den ?? e.hen) - nam;
out.push({ ten: e.ten, d: e.cat ? k * 10 - 6 : k * 10 - Math.max(0, moc - nam) / 10 + (e.biet ? 1 : 0) - (tre ? 8 : 0), e }); };
for (const d of tg.dangDien || []) if (d.denNam > nam && (d.daBiet || CFG.heLo)) { const def = safe(() => ctx.content.theCuc.get(d.id), null); push({ ten: def?.ten || d.id, slot: d.slot, tu: d.tuNam, den: d.denNam, hen: d.denNam, biet: !!d.daBiet, key: 'dd:' + d.id + '@' + d.slot }); }
if (CFG.heLo) { for (const [k0, y] of Object.entries(tg.lich || {})) if (y > nam) { const [id, slot] = k0.split('@'); const def = safe(() => ctx.content.theCuc.get(id), null); const kd = def && def.keo_dai_nam; const dur = Array.isArray(kd) ? (Number(kd[0]) + Number(kd[1])) / 2 : 0;
push({ ten: def?.ten || id, slot, tu: y, den: dur ? y + dur : null, uoc: true, hen: y, biet: false, key: id + '@' + slot }); }
for (const n of Object.values(ctx.run.nodes || {})) if (n && n.encounter && typeof n.hetHanNam === 'number' && n.hetHanNam > nam) { const def = safe(() => ctx.content.encounters.get(n.encounter), null); daEnc.add(n.encounter);
push({ ten: sachT(String(def?.ten || n.encounter)).replace(/\{[^}]*\}/g, '…'), slot: n.slot, den: n.hetHanNam, hen: n.hetHanNam, biet: false, enc: def, key: 'nd:' + n.slot + '|' + n.encounter }); } }
for (const e of safe(() => buildHen(ctx), []) || []) { if (!(e.biet || CFG.heLo) || / \((hết|bắt đầu|đang diễn)\)$/.test(e.ten)) continue; push(Object.assign({}, e, { den: e.hen })); }
if (CFG.heLo && q && q.length >= 2) for (const x of encIdx(ctx)) { if (daEnc.has(x.id)) continue; const k = khop(x.n, q); if (k) push({ ten: x.ten, enc: x.d, cat: true, hen: Infinity }); }
if (CFG.heLo && q && q.length >= 3) cdChay('tim', () => { const M = monThuong(ctx, q); if (!M.size) return; const R = rewIdx(ctx);
const thg = (id) => { const L = [...(R.get(id) || [])].filter((m) => M.has(m)); return L.length ? L.slice(0, 2).map((m) => itemName(ctx, m)).join(', ') : null; };
for (const n of Object.values(ctx.run.nodes || {})) if (n && n.encounter && typeof n.hetHanNam === 'number' && n.hetHanNam > nam) { const t = thg(n.encounter); if (!t) continue; const def = safe(() => ctx.content.encounters.get(n.encounter), null);
push({ ten: sachT(String(def?.ten || n.encounter)).replace(/\{[^}]*\}/g, '…'), slot: n.slot, den: n.hetHanNam, hen: n.hetHanNam, biet: false, enc: def, thuong: t, dk: 2, key: 'nd:' + n.slot + '|' + n.encounter }); }
for (const x of encIdx(ctx)) { if (daEnc.has(x.id)) continue; const t = thg(x.id); if (t) push({ ten: x.ten, enc: x.d, cat: true, hen: Infinity, thuong: t, dk: 2 }); } });
const kq = []; const gom = new Map();
for (const x of sapXep(out)) { const k0 = norm(x.ten); const a = gom.get(k0); if (!a) { gom.set(k0, x); kq.push(x); continue; } if (x.e.slot && x.e.slot !== a.e.slot && !(a.them || []).some((y) => y.e.slot === x.e.slot)) (a.them = a.them || []).push(x); if (x.e.thuong && !a.e.thuong) a.e.thuong = x.e.thuong; }
return kq.slice(0, max); }
let REW = null; const rewIdx = (ctx) => { if (REW && REW.c === ctx.content) return REW.m; const m = new Map();
for (const d of ctx.content.encounters.values()) { if (!d || d.an) continue; const seen = new WeakSet(); const walk = (o, dd) => { if (!o || typeof o !== 'object' || dd > 8 || seen.has(o)) return; seen.add(o);
for (const key of ['add_item', 'roi_quy']) if (key in o) { const id = typeof o[key] === 'string' ? o[key] : o[key] && o[key].id; if (typeof id === 'string' && !id.includes('{')) { let st = m.get(d.id); if (!st) m.set(d.id, st = new Set()); st.add(id); } }
for (const v of Array.isArray(o) ? o : Object.values(o)) walk(v, dd + 1); }; walk(d.choices, 0); walk(d.scenes, 0); }
REW = { c: ctx.content, m }; return m; };
const monThuong = (ctx, q) => { const s0 = new Set(); for (const it of ctx.content.items.values()) if (it.loai !== 'don_phuong' && khop(nItem(ctx, it), q) >= 5) s0.add(it.id); return s0.size > 12 ? new Set() : s0; };
const PHAI_TEN = { dan: 'đan', am: 'nhạc', kiem: 'kiếm', khi: 'khí', phu: 'phù', tran: 'trận', phat: 'phật', ngu_thu: 'ngự thú', khoi_loi: 'khôi lỗi', the: 'thể', ma: 'ma', thi: 'thi', doc: 'độc cổ', hop_hoan: 'hợp hoan', quy: 'quỷ', hoa_phap: 'hỏa', loi_phap: 'lôi', bang_phap: 'băng', am_sat: 'ám sát' };
let SECT_C = { k: '', rows: [] };
const sectRows = (ctx) => { const nam = ctx.run.nam; const k = seedKey() + '|' + (CFG.heLo ? 1 : 0) + '|' + Math.floor(nam * 4) + '|' + (ctx.run.daKhamPha || []).length; if (SECT_C.k === k) return SECT_C.rows;
const W = C('world/faction'); const td = new Map(); for (const e of ctx.run.theGioi?.dangDien || []) if (e.id === 'world.tong_mon_tuyen_do' && e.slot && e.denNam > nam) td.set(e.slot, e); const lich = ctx.run.theGioi?.lich || {}; const rows = [];
for (const sl of ctx.world.slots || []) { const inf = safe(() => (ctx.world.info(sl.id).diaDanh?.loai === 'tong_mon' ? W.sectInfo(ctx, sl.id) : null), null); const p = inf?.place; if (!p || (p.an && !CFG.heLo)) continue; const ky = lich['world.tong_mon_tuyen_do@' + sl.id];
rows.push({ slot: sl.id, ten: p.ten, phaiId: p.phai, phai: PHAI_TEN[p.phai] || p.phai || '', he: (p.he || []).map((h) => HE_TEN[h] || h), ma: !!(inf.evil || p.chinh_ma === 'ma'), td: td.get(sl.id), ky: CFG.heLo && typeof ky === 'number' && ky > nam ? ky : null, qg: tenQuoc(ctx, sl.id), tang: ({ dai_tong_mon: 'Đại tông', tong_mon: 'Tông môn', mon_phai: 'Tiểu môn' })[p.tang] || '' }); }
SECT_C = { k, rows }; return rows; };
const phaiCuaToi = (ctx) => safe(() => { const st = fn('character/path', 'styleOf')(ctx.run.nhanVat); return [...ctx.content.schools.values()].find((x) => x.id === st || x.id === 'school.' + st) || null; }, null);
function timPhai(ctx, q, loc, max) { const out = []; const toi = phaiCuaToi(ctx);
if (q || loc === 'he') for (const s of safe(() => [...ctx.content.schools.values()], []) || []) { let k = khop(norm(s.ten), q); if (!k && q && khop(norm(s.ten + ' ' + (s.duong === 'ta' ? 'tà ma đạo' : 'chính đạo') + ' hệ phái đường tu'), q)) k = 1; if (!k && q) continue;
out.push({ ten: s.ten, d: (k || 1) * 10 + 2 + (toi && toi.id === s.id ? 5 : 0) + (s.duong === 'ta' ? 0 : 1), s, toi: toi && toi.id === s.id }); }
if (loc !== 'he' && (q || loc === 'tuyen')) { const nam = ctx.run.nam; for (const r of sectRows(ctx)) { if (loc === 'tuyen' && !r.td && !(r.ky && r.ky - nam <= 6)) continue; const k = q ? khop(r.ten + ' ' + r.phai + ' ' + r.he.join(' ') + ' ' + r.qg + ' ' + r.tang + (r.ma ? ' ma tà' : ' chính') + ' tông môn', q) : 1; if (!k) continue;
const ty0 = travelY(ctx, r.slot); out.push({ ten: r.ten, d: k * 10 - (r.td && ty0 !== null && ty0 > r.td.denNam - nam ? 6 : 0) + (r.td ? 5 : r.ky ? 3 - Math.min(3, (r.ky - nam) / 2) : 0) - Math.min(4, (travelY(ctx, r.slot) ?? 40) / 10), r }); } }
return sapXep(out).slice(0, max); }
const timToi = (q, loai) => { q = String(q || '').trim(); TIM.q = q; TIM.loai = loai || 'all'; TIM.loc = ''; lsSet('timQ', q); lsSet('timLoai', TIM.loai); for (const st of TIM_ST) safe(() => { st.inp.value = q; }); act('tìm tới ' + q);
for (const l of [...LIVE]) safe(() => l.open && l.open('tim', 'tk')); setTimeout(() => safe(() => TIM.ve()), 60); };
const timTuTin = (ctx, x) => { if (x.mon) return [itemName(ctx, x.mon), 'mon']; let t = sachT(String(x.t || '')).replace(/^[^\p{L}\d]+/u, '').replace(/^[^:]{1,14}: /, '').split(/ (?:ở|tại|sắp|còn) | · |: /)[0].replace(/\s*\([^)]*\)\s*$/, '').trim(); if (t.length < 2 || t.length > 40) return null; return [t, x.loai === 'thecuc' || x.loai === 'hen' ? 'sk' : 'all']; };
const goiNV = (ctx) => { const out = []; const nv = ctx.run.nhanVat; const cg = nv.canhGioi || 0;
if (!ctx.run.tongMon?.slot && cg <= 1) out.push(['🏯 Tông môn sắp tuyển đồ', 'phai', '', 'tuyen']);
safe(() => { const nm = tenCG(cg + 1); if (!nm || /^Cảnh giới/.test(nm)) return; const n0 = norm(nm); for (const it of ctx.content.items.values()) if (it.loai === 'dan_duoc' && nItem(ctx, it).includes(n0)) { out.push(['💊 Đan lên ' + nm, 'mon', nm, 'dan_duoc']); break; } });
safe(() => { const s = phaiCuaToi(ctx); if (s) out.push(['☯ ' + s.ten + ' (đường tu của bạn)', 'phai', s.ten, '']); });
safe(() => { const e = timSk(ctx, '', 'sap', 1)[0]; if (e) out.push(['❗ ' + e.ten.slice(0, 28), 'sk', e.ten, '']); });
return out; };
const qtBtn = (key, ten, slot, kind, nam0) => { const on = !!(CFG.quanTam || {})[key]; const b = btn(on ? '⭐' : '☆', () => { CFG.quanTam = CFG.quanTam || {}; if (CFG.quanTam[key]) delete CFG.quanTam[key]; else CFG.quanTam[key] = { ten, slot, kind, nam: nam0 ?? null }; saveCfg(); act('quan tâm ' + key); cdChay('kiem', runChecks); TIM.ve && TIM.ve(); }, 'nut-nho'); b.title = on ? 'Bỏ quan tâm' : 'Quan tâm: tới gần thì Hộp tin báo'; return b; };
const hangKQ = (ten, mo, nut, chiTiet, ic) => { const r = el('div', 'display:grid;gap:2px;padding:6px 2px;border-top:1px solid var(--vien-hud,#cbbd9f)');
const top = el('div', 'display:flex;align-items:center;gap:6px'); if (ic) top.append(ic); const t = el('div', 'flex:1;min-width:0'); t.append(el('div', 'font-weight:700;' + F(14), ten)); if (mo) t.append(el('div', S.sub, mo));
top.append(t); for (const n of nut) if (n) top.append(n); r.append(top);
if (chiTiet) { const ct = el('div'); ct.style.display = 'none'; const b = btn('▸', () => { const mo2 = ct.style.display === 'none'; ct.style.display = mo2 ? '' : 'none'; b.textContent = mo2 ? '▾' : '▸'; if (mo2 && !ct.children.length) safe(() => ct.append(chiTiet())); }, 'nut-nho'); top.append(b); r.append(ct); }
return r; };
function veKQ(ctx, list, q, loai, loc) {
const nam = ctx.run.nam; const tui = ctx.run.nhanVat.tuiDo || {}; const tat = loai === 'all'; const MAX = tat ? 6 : 30; let tong = 0;
const nhomKQ = (ten, rows) => { if (!rows.length) return; tong += rows.length; if (tat) list.append(el('div', 'font-weight:700;color:#7a1f1a;margin-top:6px;' + F(13), ten)); for (const r of rows) list.append(r); };
if (loai === 'mon' && TIM.ban && !SHOP.idx && !SHOP.busy) safe(() => buildShopIndex(ctx, () => TIM.ve()));
if (tat || loai === 'mon') nhomKQ('🎒 Món', timMon(ctx, q, loai === 'mon' ? loc : '', loai === 'mon' ? 60 : MAX, loai === 'mon' ? TIM : null).map((x) => { const it = x.it; const co = tui[it.id];
const w = CFG.watch.includes(it.id); const b = btn(w ? '⭐' : '☆', () => { toggleWatch(it.id, it.ten); TIM.ve && TIM.ve(); }, 'nut-nho'); b.title = w ? 'Đang canh (Canh đồ)' : 'Canh món này: Mèo báo đấu giá, quái mang món';
const bn = boNhan(ctx, it.id); const sh = SHOP.idx && SHOP.idx.get(it.id); let ban = ''; let slB = null; if (sh && sh.length) { const g0 = sh.map((x) => ({ x, ty: travelY(ctx, x.slot) ?? 1e9 })).sort((a1, b1) => a1.ty - b1.ty)[0]; ban = '🏪 ' + g0.x.ten + ' · ' + placeName(ctx, g0.x.slot); slB = g0.x.slot; }
return hangKQ(it.ten, [loaiName(it.loai), PHAM[it.pham_cap] || '', x.cdu ? '✚ ' + x.cdu : '', it.gia ? 'giá ' + num(it.gia) : '', co ? '🎒 có ' + co : '', bn ? '🧩 Bộ ' + bn.k + '/' + bn.n : '', ban].filter(Boolean).join(' · '), [b, slB ? goBtn(ctx, slB) : null], () => itemCard(ctx, it), safe(() => icon(it.id, 30), null)); }));
if ((tat || loai === 'mon') && q && !SHOP.idx && !SHOP.busy) safe(() => buildShopIndex(ctx, () => TIM.ve()));
if (loai === 'bo' || (tat && q)) nhomKQ('🧩 Bộ đồ', loai === 'bo' ? boRows(ctx, q) : boRows(ctx, q).filter((r) => r.querySelector && r.querySelector('button')).slice(0, MAX));
if (tat || loai === 'sk') nhomKQ('❗ Sự kiện', timSk(ctx, q, loai === 'sk' ? loc : '', MAX).map((x) => { const e = x.e; const ty = e.slot ? travelY(ctx, e.slot) : null; const moc = e.tu != null && e.tu > nam ? e.tu : (e.den ?? e.hen);
const mo = [e.thuong ? '🎁 có thể được ' + e.thuong : '', e.cat ? encMo(ctx, e.enc) : namSk(e, nam), e.slot ? placeName(ctx, e.slot) : '', ty !== null ? diMat(ty) : '', ty !== null && moc > nam && ty > (e.den ?? e.hen) - nam ? '⚠ đi không kịp' : '', x.them ? '+' + x.them.length + ' nơi khác' : '', e.cat ? '(chưa xuất hiện quanh bạn)' : ''].filter(Boolean).join(' · ');
const ct = (e.enc && !e.cat) || x.them ? () => { const d = el('div', 'display:grid;gap:0'); if (e.enc && !e.cat) d.append(el('div', S.sub, encMo(ctx, e.enc)));
for (const y of (x.them || []).slice(0, 8)) d.append(hangKQ(placeName(ctx, y.e.slot), [namSk(y.e, nam), diMat(travelY(ctx, y.e.slot))].filter(Boolean).join(' · '), [goBtn(ctx, y.e.slot)])); return d; } : null;
return hangKQ(e.ten, mo, [e.cat ? null : qtBtn('sk|' + (e.key || e.ten + '|' + e.slot), e.ten, e.slot, 'sk', e.tu != null && e.tu > nam ? e.tu : e.hen), e.slot ? goBtn(ctx, e.slot) : null], ct); }));
if (tat || loai === 'phai') nhomKQ('🏯 Tông môn · Hệ phái', timPhai(ctx, q, loai === 'phai' ? loc : '', loai === 'phai' ? 40 : MAX).map((x) => {
if (x.s) { const s = x.s; const ten = (id) => safe(() => ctx.content.schools.get('school.' + id)?.ten, null) || PHAI_TEN[id] || id; const qh = s.quan_he || {}; const hop = Object.keys(qh).filter((k) => qh[k] === 'hop').map(ten); const khac = Object.keys(qh).filter((k) => qh[k] === 'khac').map(ten);
const id0 = String(s.id).replace(/^school\./, ''); const ds = () => { const d = el('div', 'display:grid;gap:0'); const L = sectRows(ctx).filter((r) => r.phaiId === id0).map((r) => ({ r, ty: travelY(ctx, r.slot) ?? 1e9 })).sort((a1, b1) => (!!b1.r.td - !!a1.r.td) || a1.ty - b1.ty).slice(0, 6);
for (const { r } of L) d.append(hangKQ(r.ten + (r.tang ? ' · ' + r.tang : ''), [r.qg, diMat(travelY(ctx, r.slot)), r.td ? '🟢 đang tuyển đồ tới năm ' + fl(r.td.denNam) : r.ky ? '⏳ tuyển đồ năm ' + fl(r.ky) : ''].filter(Boolean).join(' · '), [goBtn(ctx, r.slot)]));
if (!L.length) d.append(el('div', S.sub, 'Chưa thấy tông môn phái này' + (CFG.heLo ? '' : ' (tông môn ẩn chỉ hiện khi bật Hé lộ)') + '.')); return d; };
return hangKQ('☯ ' + s.ten + (x.toi ? ' ⭐' : ''), [s.duong === 'ta' ? 'tà đạo' : s.duong === 'chinh' ? 'chính đạo' : '', s.nghe ? 'có nghề phụ' : '', x.toi ? 'đường tu của bạn' : '', hop.length ? 'hợp: ' + hop.join(', ') : '', khac.length ? 'khắc: ' + khac.join(', ') : ''].filter(Boolean).join(' · '), [], ds); }
const r = x.r; const ty = travelY(ctx, r.slot); const td = r.td ? '🟢 đang tuyển đồ tới năm ' + fl(r.td.denNam) + ' (còn ' + yrs(r.td.denNam - nam) + ')' + (ty !== null && ty > r.td.denNam - nam ? ' ⚠ đi không kịp' : '') : r.ky ? '⏳ tuyển đồ kỳ tới: năm ' + fl(r.ky) + ' (còn ' + yrs(r.ky - nam) + ')' : '';
return hangKQ('🏯 ' + r.ten + (r.tang ? ' · ' + r.tang : ''), [r.qg, 'phái ' + r.phai, r.he.length ? 'hệ ' + r.he.join(', ') : '', r.ma ? 'tà' : 'chính', ty !== null ? diMat(ty) : '', td].filter(Boolean).join(' · '), [qtBtn('tm|' + r.slot, 'Tông môn ' + r.ten, r.slot, 'tm', r.td ? r.td.tuNam : r.ky), goBtn(ctx, r.slot)]); }));
if (tat || loai === 'noi') nhomKQ('📍 Nơi · Bí cảnh', timNoi(ctx, q, MAX).map((x) => { const ty = travelY(ctx, x.slot); const info = safe(() => ctx.world.info(x.slot), {});
const ld = String(info?.diaDanh?.loai || ''); const bc = ld === 'bi_canh' ? safe(() => bcList(ctx).find((b0) => b0.slot === x.slot), null) : null;
return hangKQ(x.ten, [NOI_TEN[ld] || ld.replace(/_/g, ' '), bc ? bc.type : '', bc && bc.window ? 'cảnh giới ' + bc.window + (bc.hop === false ? ' (chưa vừa sức)' : '') : '', bc ? (bc.open ? '🟢 đang mở, còn ' + yrs(bc.years) : '⏳ mở sau ' + yrs(bc.years) + ' (năm ' + fl(nam + bc.years) + ')') : '', explored(ctx, x.slot) ? 'đã ghé' : 'chưa ghé', ty !== null ? diMat(ty) : ''].filter(Boolean).join(' · '), [qtBtn('noi|' + x.slot, x.ten, x.slot, 'noi', null), goBtn(ctx, x.slot)]); }));
if (tat || loai === 'tong') nhomKQ('👤 Người', timTong(ctx, q, '', MAX).map((x) => {
if (x.npc) { const ri = relInfo(x.npc); const slot = ri?.place?.slot; const lab = (DANH_PHAN.find((d) => d[0] === x.n.danhPhan) || [0, x.n.danhPhan || 'chưa quen'])[1];
return hangKQ('👤 ' + x.ten, lab + ' · hảo cảm ' + Math.round(x.n.haoCam || 0) + (slot && x.n.song !== false ? ' · ' + diMat(travelY(ctx, slot)) : ''), [slot && x.n.song !== false ? goBtn(ctx, slot) : null]); }
const ty = travelY(ctx, x.slot); return hangKQ(x.ten, (x.ma ? 'tà' : 'chính') + (ty !== null ? ' · ' + diMat(ty) : '') + (x.td ? ' · 🟢 tuyển đồ tới năm ' + Math.floor(x.td.denNam) : ''), [qtBtn('tm|' + x.slot, 'Tông môn ' + x.ten, x.slot, 'tm', x.td ? x.td.tuNam : null), goBtn(ctx, x.slot)]); }));
if (tat || loai === 'quai') nhomKQ('👹 Quái', timQuai(ctx, q, MAX).map((x) => { const c = enemyCard(ctx, x.en); return hangKQ(x.en.ten, (c.querySelector('div:nth-child(2)') || {}).textContent || realmName(x.en.canh_gioi || 0, 0), []); }));
if (tat || loai === 'don') nhomKQ('📜 Đơn phương', timDon(ctx, q, MAX).map((x) => { const nl = (x.dp.chu || []).map((c) => itemName(ctx, c.id) + ' ' + (tui[c.id] || 0) + '/' + c.so); const du = (x.dp.chu || []).every((c) => (tui[c.id] || 0) >= c.so);
return hangKQ(x.ten, 'Ra: ' + x.ra + ' · ' + (du ? '✓ đủ nguyên liệu' : 'cần: ' + nl.join(', ')) + (x.dp.linh_thach ? ' · ' + num(x.dp.linh_thach) + ' linh thạch' : ''), []); }));
if (!tong) list.append(el('div', S.sub + ';padding:6px 2px', q ? 'Chưa tìm thấy' + (loai !== 'all' ? ' trong ' + TIM_LOAI.find((x) => x[0] === loai)[1].replace(/^\S+\s/, '') + ' · thử bỏ lọc' : '') + ' hoặc gõ không dấu.' + (CFG.heLo ? '' : ' Thứ game còn giấu chỉ hiện khi bật Hé lộ.') : 'Gõ tên món, sự kiện, tông môn, hệ phái, nơi, quái… hoặc chạm một gợi ý.'));
}
const TIM_CHU = new WeakMap(); TIM.ve = () => { for (const st of TIM_ST) safe(() => st.ve()); }; const TIM_ST = new Set();
function timChung(ctx, chu) {
const st0 = chu && TIM_CHU.get(chu);
if (st0 && ctx) { requestAnimationFrame(() => { safe(() => st0.ve()); if (st0.dangGo) { st0.inp.focus(); const n = st0.inp.value.length; safe(() => st0.inp.setSelectionRange(n, n)); } }); return st0.p; }
const p = el('div', 'display:grid;gap:6px;margin:14px 0 8px'); p.className = 'htt-tim-chung';
if (!ctx) { p.append(el('div', S.sub, 'Vào kiếp chơi để tìm.')); return p; }
const o = el('div', 'position:relative');
const inp = el('input', 'width:100%;box-sizing:border-box;padding:11px 40px 11px 42px;border:2px solid #7a1f1a;border-radius:12px;background:#fffaf0;color:var(--muc,#2b2b2b);' + F(16));
inp.type = 'text'; inp.autocomplete = 'off'; inp.placeholder = 'Tìm món, sự kiện, tông môn, nơi…'; inp.value = TIM.q; inp.setAttribute('enterkeyhint', 'search');
const kinh = el('div', 'position:absolute;left:10px;top:50%;transform:translateY(-50%);pointer-events:none'); kinh.append(inkIcon('i_tra', 24));
const xoa = btn('✕', () => { inp.value = ''; TIM.q = ''; TIM.loc = ''; lsSet('timQ', ''); ve(); inp.focus(); }, 'nut-nho'); xoa.style.cssText += ';position:absolute;right:6px;top:50%;transform:translateY(-50%);border:none;background:transparent;min-height:32px';
o.append(kinh, inp, xoa); o.style.cssText += ';position:sticky;z-index:4;background:var(--giay,#f3ead6);padding:4px 0';
requestAnimationFrame(() => safe(() => { const r = p.closest('.htt-root'); const pin = r && [...r.children].find((x) => x.style && x.style.position === 'sticky'); o.style.top = (pin ? pin.offsetHeight : 0) + 'px'; }));
const chips = el('div', 'display:flex;gap:6px;overflow-x:auto;white-space:nowrap;padding-bottom:2px;-webkit-overflow-scrolling:touch'); chips.dataset.cuon = '1';
const phu = el('div', 'display:grid;gap:4px'); const list = el('div', 'display:grid;min-width:0');
p.append(o, chips, phu, list);
const ve = () => { const q = norm(TIM.q); const ctx2 = ctxNow() || ctx;
chips.replaceChildren(); for (const [k, l] of TIM_LOAI) { const on = TIM.loai === k; const b = btn(l, () => { TIM.loai = k; TIM.loc = ''; lsSet('timLoai', k); act('lọc tìm ' + k); ve(); }, on ? 'nut-chinh' : 'nut-phu'); b.style.cssText += ';border-radius:16px;padding:5px 11px;flex:0 0 auto'; chips.append(b); }
phu.replaceChildren(); list.replaceChildren(); xoa.style.visibility = TIM.q ? 'visible' : 'hidden';
if (TIM.loai === 'mon') safe(() => {   // 4.3.3: lọc như màn đặt hàng của game — loại · phẩm · hợp cảnh giới · đang bán
const hang = (L) => { const r = el('div', 'display:flex;gap:5px;overflow-x:auto;white-space:nowrap;padding-bottom:2px;-webkit-overflow-scrolling:touch'); r.dataset.cuon = '1'; for (const b of L) { b.style.cssText += ';border-radius:14px;padding:3px 10px;flex:0 0 auto;min-height:30px;' + F(12.5); r.append(b); } return r; };
const chip = (l, on, f) => btn(l, () => { f(); act('lọc món'); ve(); }, on ? 'nut-chinh' : 'nut-phu');
const nLoc = [TIM.loc, TIM.pham, TIM.hop, TIM.toi, TIM.ban, TIM.he].filter(Boolean).length;
const mo = btn('⚙ Lọc' + (nLoc ? ' (' + nLoc + ')' : '') + (TIM.locMo ? ' ▴' : ' ▾'), () => { TIM.locMo = !TIM.locMo; ve(); }, nLoc ? 'nut-chinh' : 'nut-nho'); const r0 = row(mo); phu.append(r0);
if (TIM.locMo) phu.append(hang([chip('Mọi loại', !TIM.loc, () => { TIM.loc = ''; }), ...timLoaiMon(ctx2).map((l) => chip(loaiName(l), TIM.loc === l, () => { TIM.loc = TIM.loc === l ? '' : l; }))]));
if (TIM.locMo) phu.append(hang([chip('Mọi phẩm', !TIM.pham, () => { TIM.pham = 0; }), ...[1, 2, 3, 4, 5, 6, 7, 8].filter((k) => PHAM[k]).map((k) => chip(PHAM[k], TIM.pham === k, () => { TIM.pham = TIM.pham === k ? 0 : k; })),
chip('🎯 Hợp cảnh giới', TIM.hop, () => { TIM.hop = !TIM.hop; }), chip('✦ Hợp tôi', TIM.toi, () => { TIM.toi = !TIM.toi; if (TIM.toi && !['', 'cong_phap', 'phap_khi'].includes(TIM.loc)) TIM.loc = ''; }), chip('🏪 Đang bán', TIM.ban, () => { TIM.ban = !TIM.ban; })]));
if (TIM.locMo) phu.append(hang([chip('Mọi hệ', !TIM.he, () => { TIM.he = ''; }), ...TIM_HE.map(([k, t]) => chip(t, TIM.he === k, () => { TIM.he = TIM.he === k ? '' : k; }))]));
if (timLocMon()) { const xo = btn('✕ Bỏ lọc', () => { TIM.loc = ''; TIM.pham = 0; TIM.hop = false; TIM.ban = false; TIM.he = ''; TIM.toi = false; ve(); }, 'nut-nho'); r0.append(xo); } });
if (!q && TIM.loai !== 'bo' && !(TIM.loai === 'mon' ? timLocMon() : TIM.loc)) {
const qts = Object.entries(CFG.quanTam || {}); const nW = CFG.watch.length; const da = timDa();
const hang = el('div', 'display:flex;gap:6px;flex-wrap:wrap');
const moFold = (k) => { TIM.mo = TIM.mo === k ? '' : k; ve(); };
hang.append(btn('⭐ Quan tâm (' + (qts.length + nW) + ') ' + (TIM.mo === 'qt' ? '▴' : '▾'), () => moFold('qt'), 'nut-nho'), btn('🕘 Đã tìm ' + (TIM.mo === 'da' ? '▴' : '▾'), () => moFold('da'), 'nut-nho'));
phu.append(hang);
if (TIM.mo === 'qt') { const box = el('div', 'display:grid;gap:0'); const nam = ctx2.run.nam;
for (const id of CFG.watch) box.append(hangKQ(itemName(ctx2, id), 'Đang canh: Mèo báo đấu giá, quái mang món', [btn('✕', () => { toggleWatch(id, itemName(ctx2, id)); ve(); }, 'nut-nho')], null, safe(() => icon(id, 28), null)));
for (const [k, v] of qts.sort((x, y) => (x[1].nam ?? 1e9) - (y[1].nam ?? 1e9))) box.append(hangKQ(v.ten, [v.nam ? (v.nam > nam ? 'còn ' + yrs(v.nam - nam) : 'đang diễn') : '', v.slot ? placeName(ctx2, v.slot) : ''].filter(Boolean).join(' · '), [v.slot ? goBtn(ctx2, v.slot) : null, btn('✕', () => { delete CFG.quanTam[k]; saveCfg(); ve(); }, 'nut-nho')]));
if (!box.children.length) box.append(el('div', S.sub, 'Chưa quan tâm gì. Chạm ☆ ở kết quả tìm để thêm.')); phu.append(box); }
if (TIM.mo === 'da') { const box = el('div', 'display:flex;gap:6px;flex-wrap:wrap'); for (const t of da) box.append(btn(t, () => { inp.value = t; TIM.q = t; lsSet('timQ', t); ve(); }, 'nut-nho'));
if (da.length) box.append(btn('✕ Xoá', () => { lsSet('timDa', []); ve(); }, 'nut-nho')); else box.append(el('div', S.sub, 'Chưa tìm gì.')); phu.append(box); }
safe(() => { const L = goiNV(ctx2); if (!L.length) return; const g2 = el('div', 'display:flex;gap:6px;flex-wrap:wrap;align-items:center'); g2.append(el('span', S.sub, 'Cho bạn:'));
for (const [l, k, q0, loc] of L) g2.append(btn(l, () => { TIM.loai = k; TIM.loc = loc; lsSet('timLoai', k); inp.value = q0; TIM.q = q0; lsSet('timQ', q0); act('gợi ý nhân vật ' + l); ve(); }, 'nut-nho')); phu.append(g2); });
const goi = el('div', 'display:flex;gap:6px;flex-wrap:wrap;align-items:center'); goi.append(el('span', S.sub, 'Hay tìm:'));
for (const [l, k, q0, loc] of TIM_GOI) goi.append(btn(l, () => { TIM.loai = k; TIM.loc = loc; lsSet('timLoai', k); if (q0) { inp.value = q0; TIM.q = q0; } act('gợi ý tìm ' + l); ve(); }, 'nut-nho'));
phu.append(goi);
if (!(TIM.loai === 'mon' ? timLocMon() : TIM.loc)) return;
}
safe(() => veKQ(ctx2, list, q, TIM.loai, TIM.loc));
};
const st = { p, inp, dangGo: false, ve: () => { if (p.isConnected) ve(); else if (!chu || !chu.isConnected) TIM_ST.delete(st); } }; TIM_ST.add(st); if (chu) TIM_CHU.set(chu, st);
inp.addEventListener('focus', () => { st.dangGo = true; }); inp.addEventListener('blur', () => { setTimeout(() => { if (document.activeElement !== inp) st.dangGo = false; }, 50); });
let t1 = null, t2 = null; inp.addEventListener('input', () => { TIM.q = inp.value; TIM.loc = ''; lsSet('timQ', inp.value); clearTimeout(t1); t1 = setTimeout(() => safe(ve), 150); clearTimeout(t2); t2 = setTimeout(() => ghiDa(inp.value), 1500); });
inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { ghiDa(inp.value); inp.blur(); } });
ve(); return p;
}
const CNV = { moi: null, dang: '', loi: '', xem: 0, ve: [] };
const cnApi = () => window.__HTT_CN || null;
const cnLon = (a, b) => { const f = safe(() => cnApi().so, null); return f ? f(a) > f(b) : false; };
const cnBan = () => { const r = safe(() => TT.state().run, null); if (!r) return ''; if (r.active) return 'đang trong sự kiện'; if (r.realmTrip) return 'đang trong bí cảnh'; if (r.tran || safe(() => TT.state().combat, null)) return 'đang trong trận'; return ''; };
const cnDoi = () => { for (const f of CNV.ve) safe(f); };
const CN_GIO = 3 * 3600 * 1000;
let cnLan = 0;
async function kiemBanMoi(tay) {
const api = cnApi(); if (!api) return;
if (!navigator.onLine) { if (tay) { CNV.loi = 'Máy đang không có mạng.'; cnDoi(); } return; }
if (CNV.dang) return; CNV.dang = 'kiem'; CNV.loi = ''; cnLan = Date.now(); cnDoi();
try { const k = await api.kiem(); CNV.xem = Date.now();
if (cnLon(k.ver, VER)) { CNV.moi = k; if (!tay && k.khan) { setTimeout(() => safe(() => cnNgam(k)), 1500); safe(() => notify('mod', 'khan|' + k.ver, '🚨 Bản vá khẩn ' + k.ver, k.khan, { open: ['them', 'gt'], lv: 'do' })); } }
else CNV.moi = null;
} catch (e) { if (tay) CNV.loi = String(e && e.message || e).replace(/^Error:\s*/, '') + '.'; }
CNV.dang = ''; cnDoi();
}
let CN_THU = 0;
const cnSan = () => !!(CFG.cnCho && cnLon(CFG.cnCho.ver, VER));
function cnDotVe() { if (FAB && FAB._cn) FAB._cn.style.display = cnSan() ? 'block' : 'none'; }
async function cnNgam(k) { const api = cnApi(); if (!api || !k || CNV.dang) return; if (CFG.cnCho && CFG.cnCho.ver === k.ver) return;
if (safe(() => navigator.connection && navigator.connection.saveData, false)) return;
if (cnBan()) { if (++CN_THU < 40) setTimeout(() => safe(() => cnNgam(k)), 2 * 60 * 1000); return; }
await new Promise((ok) => ranh(ok, 4000)); CNV.dang = 'ngam'; try { const g = await api.tai(); if (!cnLon(g.nhan.ver, VER)) throw new Error('không mới hơn'); await api.cai(g);
CFG.cnCho = { ver: g.nhan.ver, khan: g.nhan.khan || '' }; saveCfg(); CNV.moi = null; act('cài ngầm ' + g.nhan.ver); safe(cnDotVe); } catch (e) { act('cài ngầm lỗi: ' + String(e && e.message || e).slice(0, 60)); }
CNV.dang = ''; cnDoi(); }
async function capNhatNgay() {
const api = cnApi(); const k = CNV.moi; if (!api || !k || CNV.dang) return; const ban = cnBan();
if (ban) { toast('Bạn ' + ban + '. Xong việc đang làm rồi bấm Cập nhật.'); return; }
CNV.dang = 'cai'; CNV.loi = ''; cnDoi(); act('cập nhật lên ' + k.ver);
try { const g = await api.tai(); if (!cnLon(g.nhan.ver, VER)) throw new Error('bản trên mạng không mới hơn');
await api.cai(g); CFG.cnCho = { ver: g.nhan.ver, khan: g.nhan.khan || '' }; saveCfg(); CNV.moi = null; CNV.dang = ''; cnDoi();
if (await hoiChac('Đã cài sẵn ' + g.nhan.ver, 'Mở lại game bây giờ để dùng bản mới? Không thì bản mới tự áp dụng ở lần mở game sau.')) setTimeout(() => location.reload(), 300); }
catch (e) { CNV.dang = ''; CNV.loi = 'Không tự cài được: ' + String(e && e.message || e).replace(/^Error:\s*/, '') + '. Làm tay: Cấu hình → Mods → Cài mod → Chọn tệp mod mới.'; cnDoi(); }
}
const moMuc = (o) => { CFG.nhom = o[0]; CFG.sub = CFG.sub || {}; CFG.sub['g_' + o[0]] = o[1]; saveCfg(); WIN.open(); };
const CN_BQ = 12 * 3600 * 1000;
const cnNhan = () => { const k = CNV.moi; if (!k || k.khan || CNV.dang === 'cai' || cnSan()) return false; const b = String(lsGet('boqua411', '') || '').split('|'); return !(b[0] === k.ver && Date.now() < Number(b[1] || 0)); };
let CN_XO = null;
function cnXo(hb) { if (CN_XO) { safe(() => CN_XO.remove()); CN_XO = null; return; } const k = CNV.moi; if (!k) return;
const tat = () => { safe(() => CN_XO.remove()); CN_XO = null; };
const x = el('div', 'position:fixed;z-index:2147483001;width:260px;max-width:calc(100vw - 16px);padding:9px 11px;background:var(--giay,#f3ead6);color:var(--muc,#2b2b2b);border:1.5px solid #2f6b3a;border-radius:10px;box-shadow:0 4px 14px rgba(0,0,0,.25);' + F(12.5));
x.addEventListener('pointerdown', (e) => e.stopPropagation()); x.append(el('div', 'font-weight:700;color:#2f6b3a;margin-bottom:4px;' + F(13.5), '⬆ Có bản ' + k.ver));
for (const d of (k.moi && k.moi.length ? k.moi : [k.ghi]).filter(Boolean).slice(0, 3)) x.append(el('div', 'margin-bottom:3px;line-height:1.4', '• ' + d));
x.append(el('div', S.sub + ';margin:2px 0 6px', (k.dl ? 'Gói tải ~' + Math.max(1, Math.round(k.dl / 1024)) + ' KB. ' : '') + 'Máy yếu có thể chờ xem người khác dùng thử trước.'));
const cn = btn('⬇ Cập nhật ngay', () => { tat(); safe(() => moMuc(['them', 'gt'])); setTimeout(() => safe(capNhatNgay), 400); }, 'nut-chinh'); cn.style.cssText += ';background:#2f6b3a;color:#fff;border-color:#24532c';
const bq = btn('Bỏ qua', () => { lsSet('boqua411', k.ver + '|' + (Date.now() + CN_BQ)); tat(); act('bỏ qua bản ' + k.ver); cnDoi(); }, 'nut-nho');
const r = el('div', 'display:flex;gap:6px;justify-content:flex-end'); r.append(bq, cn); x.append(r); document.body.append(x); CN_XO = x;
const b = hb.getBoundingClientRect(); const w = x.getBoundingClientRect().width; x.style.left = Math.max(8, Math.min(innerWidth - w - 8, b.right - w)) + 'px'; x.style.top = (b.bottom + 6) + 'px';
setTimeout(() => { const ngoai = (e) => { if (!CN_XO) { document.removeEventListener('pointerdown', ngoai, true); return; } if (!CN_XO.contains(e.target) && e.target !== hb) { tat(); document.removeEventListener('pointerdown', ngoai, true); } }; document.addEventListener('pointerdown', ngoai, true); }, 0); }
const khungNho = (tieuDe, dong, nut, mau) => {
const k = el('div', 'position:fixed;z-index:2147483000;max-width:290px;padding:10px 12px;background:var(--giay,#f3ead6);color:var(--muc,#2b2b2b);border:2px solid ' + (mau || '#7a1f1a') + ';border-radius:10px;box-shadow:0 4px 14px rgba(0,0,0,.25);' + F(13));
k.className = 'htt-khung-cn'; k.append(el('div', 'font-weight:700;color:' + (mau || '#7a1f1a') + ';margin-bottom:4px', tieuDe));
for (const d of dong) if (d) k.append(el('div', 'margin-bottom:4px;line-height:1.4', d));
const r = el('div', 'display:flex;gap:6px;justify-content:flex-end;margin-top:4px'); for (const b of nut) r.append(b); k.append(r); document.body.append(k);
const fr = safe(() => FAB && FAB.getBoundingClientRect(), null); const W = innerWidth, H = innerHeight; const kr = k.getBoundingClientRect();
let x = fr ? fr.left - kr.width - 8 : W - kr.width - 12; let y = fr ? fr.top + fr.height / 2 - kr.height / 2 : H - kr.height - 90;
if (x < 8) x = fr ? Math.min(W - kr.width - 8, fr.right + 8) : 8; y = Math.max(8, Math.min(H - kr.height - 8, y));
k.style.left = Math.max(8, x) + 'px'; k.style.top = y + 'px'; return k;
};
function coGiMoi(c) {
const moi = (c.moi && c.moi.length ? c.moi : (c.ghi ? [c.ghi] : [])).slice(0, 6);
let k = null; const ok = btn('Đóng', () => safe(() => k.remove()), 'nut-chinh');
k = khungNho('✓ Đã lên ' + VER + ' · Có gì mới', moi.map((x) => '• ' + x), [btn('📝 Xem thêm', () => { safe(() => k.remove()); safe(() => moMuc(['them', 'gt'])); }), ok]);
}
function hopCapNhat() {
const box = el('div', 'margin:0 0 10px;padding:8px 10px;border:1.5px solid #7a1f1a;border-radius:10px;background:var(--giay,#f3ead6)');
const ve = () => { box.textContent = ''; const g = CNV.moi;
const cho = CFG.cnCho && cnLon(CFG.cnCho.ver, VER) ? CFG.cnCho.ver : '';
const tt = CNV.dang === 'kiem' ? '⏳ đang kiểm…' : CNV.dang === 'cai' || CNV.dang === 'ngam' ? '⏳ đang tải bản mới…' : cho ? '⬇ đã tải sẵn ' + cho + ' · mở lại game để dùng' : g ? '⬆ có bản ' + g.ver + ' · chạm 🔄 để cập nhật' : CNV.loi ? '' : CNV.xem ? '✓ mới nhất' : '';
const h1 = el('div', 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding-right:24px'); h1.append(el('span', 'font-weight:700;color:#7a1f1a;' + F(13), '📦 ' + VER), el('span', 'flex:1;min-width:0;color:' + (g ? '#a8322a' : '#2f7a3f') + ';' + F(12.5), tt));
const moi = btn('📝 Có gì mới', () => { const c = safe(() => cnApi().co(), null) || {}; coGiMoi(c.toi === VER ? c : { moi: MOI_BAN_44 }); }, 'nut-nho'); moi.style.cssText += ';min-height:28px;padding:2px 8px;' + F(12);
const kb = btn('🔄', () => { if (CNV.dang) return; if (CNV.moi) capNhatNgay(); else kiemBanMoi(true); }, 'nut-nho'); kb.title = 'Kiểm bản mới'; kb.setAttribute('aria-label', 'Kiểm bản mới'); kb.style.cssText += ';min-height:28px;min-width:34px;padding:2px 6px';
h1.append(moi, kb); box.append(h1);
if (cho) { const dn = btn('↻ Dùng ngay ' + cho, async () => { if (cnBan()) { toast('Bạn ' + cnBan() + '. Xong việc rồi bấm lại.'); return; } if (AUTO.on) autoStop('Dừng để mở bản mới.', true); act('dùng ngay ' + cho); setTimeout(() => location.reload(), 200); }, 'nut-chinh'); dn.style.cssText += ';display:block;width:100%;margin:6px 0 0'; box.append(dn); }
if (false) { const b = btn('', () => {}, 'nut-chinh');
if (g.khan || g.ghi) box.append(el('div', S.txt + (g.khan ? ';color:#b8322a;font-weight:700' : ''), (g.khan ? '🚨 ' + g.khan : g.ghi))); }
if (CNV.loi) box.append(el('div', S.txt + ';color:#b8322a', CNV.loi));
{ const mdl = modDoiLuat(); if (mdl) box.append(el('div', 'padding:6px 9px;margin:6px 0 0;border-radius:8px;background:#fbe9e6;border:1px solid #d9958c;color:#7a1f1a;' + F(12.5), '⚠️ Kiếp này đang ghi mod đổi luật: ' + mdl + '. Game tạm khóa Tỉ thí. Hỗ Trợ Tân Thủ chỉ đọc, không đổi luật.')); }
if (typeof DecompressionStream !== 'function') box.append(el('div', S.txt + ';color:#8a5a00', '📱 Trình duyệt máy này cũ (cần iOS 16.4+ / Chrome 103+) nên chưa tự cập nhật được. Có bản mới thì tải tệp ở nhóm FB / Discord rồi cài tay trong Cấu hình → Mods.'));
const n = safe(() => cnApi().loi().length, 0);
const bl = fold('cn_bao_loi', (n ? '🐞' : '💬') + ' Báo lỗi & góp ý' + (n ? ' (' + n + ')' : ''), n ? 'Có lỗi ghi trên máy · chạm để gửi' : 'Chạm để gửi lỗi hoặc góp ý', (b) => {
b.append(el('div', S.txt + ';' + F(14), 'Mod chỉ lưu lỗi trên máy bạn, không tự gửi đi đâu. Bấm gửi: mod chép sẵn, bạn chỉ việc dán.'), el('div', S.txt + ';' + F(14) + ';color:#8a5a00', '📎 Nhớ gửi kèm file save của game (Cấu hình → Lưu tiến trình) để mình tìm lỗi nhanh hơn.'));
{ const dc = demChu(8); const w = el('div', 'display:grid;gap:4px;margin:6px 0;padding:7px 9px;border-radius:8px;background:var(--nen-hud,#efe6d2);border:1px solid var(--vien-muc)');
w.append(el('div', S.txt + ';' + F(13.5), '📊 Mod đếm bạn mở mục nào bao nhiêu lần (chỉ lưu trong máy). Số này chỉ đi kèm khi bạn tự bấm gửi báo lỗi, để biết mục nào cần làm tốt hơn.'), el('div', S.sub, dc || 'Chưa đếm được gì.'));
if (dc) w.append(row(btn('🗑 Xoá số đếm', () => { DEM = {}; lsSet('dem', {}); toast('Đã xoá số đếm'); rebuildAll(); }, 'nut-nho'))); b.append(w); }
const tx = () => safe(() => cnApi().baoLoi(''), 'Hỗ Trợ Tân Thủ ' + VER) + (demChu(6) ? '\nMở nhiều: ' + demChu(6) : '');
const chepRoiMo = async (url, ten) => { const ok = await safe(() => cnApi().chep(tx()), Promise.resolve(false)); if (!url) { toast(ok ? 'Đã chép báo lỗi. Dán vào tin nhắn nhé.' : 'Không chép được, bấm Tải tệp.'); return; } moLink(url, ten, ok ? 'Báo lỗi đã được chép sẵn, bạn dán vào tin nhắn.' : ''); };
const cho = CFG.cnCho && cnLon(CFG.cnCho.ver, VER) ? CFG.cnCho.ver : ''; const moiV = cho || (CNV.moi && CNV.moi.ver) || '';
if (moiV) { const w = el('div', 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:7px 9px;margin:6px 0;border-radius:8px;background:#fff4d6;border:1px solid #e0b64a;' + F(12.5));
w.append(el('span', 'flex:1 1 12em', '⬆ Bạn đang dùng ' + VER + ', đã có ' + moiV + '. ' + (cho ? 'Mở lại game để dùng bản mới rồi thử lại' : 'Cập nhật rồi thử lại') + ', có thể lỗi đã được sửa.'));
if (!cho) w.append(btn('Cập nhật', () => { if (!CNV.dang) capNhatNgay(); }, 'nut-nho')); b.append(w); }
const cuN = safe(() => cnApi().loiCu(), 0) || 0; if (cuN) b.append(el('div', S.sub, '(' + cuN + ' lỗi của bản cũ đã ẩn, không chép vào báo lỗi)'));
{ const L = (safe(() => cnApi().loi(), []) || []).slice().reverse(); if (L.length) {   // 4.4.2: mỗi lỗi 1 dòng dễ hiểu, gộp trùng, 3 dòng đầu + Xem thêm
const gop = []; for (const x of L) { const g = giaiLoi(x); const k = g[1]; const c = gop.find((y) => y.k === k); if (c) c.n += (x.c || 1); else gop.push({ k, ic: g[0], n: x.c || 1, t: x.t }); }
const box2 = el('div', 'display:grid;gap:4px;margin:6px 0;padding:7px 9px;border-radius:8px;background:var(--nen-hud,#efe6d2);border:1px solid var(--vien-muc)');
box2.append(el('div', 'font-weight:700;' + F(12.5), 'Mod đọc được:'));
const moLoi = CFG.blMo === true; const ds = gop.length > 3 && !moLoi ? gop.slice(0, 3) : gop;
for (const y of ds) { const d0 = new Date(y.t); box2.append(el('div', F(12.5) + ';line-height:1.4', y.ic + ' ' + y.k + (y.n > 1 ? ' (×' + y.n + ')' : '') + ' · ' + String(d0.getHours()).padStart(2, '0') + ':' + String(d0.getMinutes()).padStart(2, '0'))); }
if (gop.length > 3) { const xt = el('div', 'cursor:pointer;font-weight:700;color:#7a1f1a;' + F(12), moLoi ? '▴ Thu gọn' : '▾ Xem thêm (' + (gop.length - 3) + ' lỗi)'); xt.onclick = () => { CFG.blMo = !moLoi; saveCfg(); rebuildAll(); }; box2.append(xt); }
box2.append(el('div', S.sub, '🟢 chỉ mất 1 gợi ý · 🟡 1 mục có thể hiện thiếu · 🔴 nên tắt mod và báo ngay')); b.append(box2); } }
{ for (const k of Object.keys(CFG.tat).filter((k0) => CD_TEN[k0])) { const x = CFG.tat[k]; const r = el('div', 'display:flex;gap:8px;align-items:center;' + F(12.5));
r.append(el('span', 'flex:1;min-width:0', '🔌 Đang tắt: ' + CD_TEN[k] + (x.tu ? ' (tự tắt vì lỗi lặp' + (x.mod ? ', có thể do mod ' + x.mod : '') + ')' : '')), btn('Bật lại', () => { cdDat(k, false); rebuildAll(); }, 'nut-nho')); b.append(r);
if (x.mod) b.append(el('div', S.sub, 'Hoặc tắt mod ' + x.mod + ' ở Cấu hình → Mods của game.')); }
const vua = Object.keys(CD_LOI).filter((k) => CD_TEN[k] && !CFG.tat[k] && (CD_LOI[k] || []).length); if (vua.length) { const r = el('div', 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;' + F(12.5)); r.append(el('span', null, 'Tính năng vừa lỗi:'));
for (const k of vua) r.append(btn('Tắt ' + CD_TEN[k], () => { cdDat(k, true); if (k === 'helo') safe(xoaHL); rebuildAll(); }, 'nut-nho')); b.append(r); } }
b.append(el('div', S.sub + ';color:#8a5a00', '✍️ Dán xong nhớ ghi tên Discord / FB của bạn để được trả lời.'));
const kq = el('div', 'display:none;flex-direction:column;gap:6px;margin-top:6px');
const nutTo = (t, f, chinh) => { const x = btn(t, f, chinh ? 'nut-chinh' : 'nut-phu'); x.style.cssText += ';flex:1 1 0;min-height:38px;font-weight:700;' + F(13.5); return x; };
const chepBtn = btn('📋 Chép báo lỗi', async () => { const ok = await safe(() => cnApi().chep(tx()), Promise.resolve(false)); kq.replaceChildren(); kq.style.display = 'flex';
kq.append(el('div', S.sub, ok ? '✓ Đã chép · dán vào:' : 'Không chép được, chụp màn hình gửi giúp nhé.'));
const r1 = el('div', 'display:flex;gap:8px'); r1.append(nutTo('💬 Discord', () => moLink(DISCORD, 'Discord', 'Dán báo lỗi vào ô chat.'), true), nutTo('📘 FB', () => moLink(FB_GROUP, 'nhóm Facebook', 'Dán báo lỗi vào bài viết hoặc bình luận.'), true));
const xo = nutTo('🗑 Xóa lỗi cũ', () => { safe(() => cnApi().xoaLoi()); toast('Đã xóa lỗi cũ'); rebuildAll(); }); xo.style.opacity = '.8';
kq.append(r1, xo); }, 'nut-chinh');
b.append(chepBtn, kq);
});
bl.style.marginTop = '6px'; safe(() => { const t = bl.firstChild.children[1].firstChild; t.style.cssText += ';' + F(16); });
box.append(bl); };
ve(); CNV.ve.push(() => { if (box.isConnected) ve(); }); if (CNV.ve.length > 20) CNV.ve.splice(0, CNV.ve.length - 20); return box;
}
const MOI_BAN_44 = ['🏔 Đạt Nhân Gian Chí Tôn thì Việc nên làm, Dự đoán không còn báo đột phá', '💰 Bảng Bán trong Túi đồ giống Bán nhanh của game, chung bộ lọc với Tự Săn, khóa 🔒 từng món', '🧩 Tìm → Bộ đồ: thiếu món nào, kiếm ở đâu, theo dõi bộ', '🔮 Hé lộ: màu theo mức game chấm, lựa chọn nhiều tầng, màn chức năng không hiện dòng trống', '🏆 Xếp hạng: bộ màu riêng, lời bình, nhớ lần tính, nút 🔄 · ảnh nhân vật đúng game', '⬆ Bản mới chỉ hiện nhãn trên thanh tiêu đề, bạn tự chọn cập nhật', '🥚 Trứng chồng: tỉ lệ ấp cả chồng · 📒 Nhật ký bán · mod nhẹ hơn'];
safe(() => { const st = document.createElement('style'); st.textContent = '.htt-hh{display:inline-flex;align-items:center;gap:4px;padding:1px 10px 2px;border-radius:999px;font-weight:700;font-family:Georgia,serif;line-height:1.45;vertical-align:middle;color:#fff;background-size:200% 100%}.htt-hh0{background:#6d6154}.htt-hh1{background-image:linear-gradient(90deg,#3f7d3a,#62a457,#3f7d3a)}.htt-hh2{background-image:linear-gradient(135deg,#1d6470,#2a8c99);box-shadow:0 0 0 1.5px #7fd6df}.htt-hh3{background-image:linear-gradient(135deg,#244c8a,#3a6fc2)}.htt-hh4{background-image:linear-gradient(135deg,#5e2d80,#8a4bb3);box-shadow:0 0 6px 1px rgba(150,80,200,.45)}.htt-hh5{color:#fff4d6;background-image:linear-gradient(110deg,#8a1f19,#c2392d 40%,#e0a83a 50%,#c2392d 60%,#8a1f19);background-size:250% 100%;box-shadow:0 0 0 1.5px #e8b93a}.htt-hh6{color:#5a3a00;background-image:linear-gradient(110deg,#c99525,#e8b93a 35%,#fff1b8 50%,#e8b93a 65%,#b07d16);background-size:250% 100%;box-shadow:0 0 0 1.5px #8a6000,0 0 9px rgba(232,185,58,.65)}.htt-hh-dong.htt-hh1{animation:htt-khi 4s linear infinite}.htt-hh-dong.htt-hh2{animation:htt-vien 2.8s ease-in-out infinite alternate}.htt-hh-dong.htt-hh4{animation:htt-hao 2.6s ease-in-out infinite alternate}.htt-hh-dong.htt-hh5,.htt-hh-dong.htt-hh6{animation:htt-kim 3.2s ease-in-out infinite}.htt-xh{position:relative;display:inline-flex;align-items:center;gap:4px;padding:1px 11px 2px;border-radius:3px 12px 3px 12px;font-weight:700;font-family:Georgia,serif;font-size:12px;line-height:1.5;letter-spacing:.2px;color:#fff;border:1px solid transparent}.htt-hg0{color:#6d6154;background:transparent;border:1px dashed #a99b86}.htt-hg1{color:#fff3e2;background:linear-gradient(135deg,#6e3f1f,#b8733f 50%,#6e3f1f);border-color:#d99a66}.htt-hg2{color:#1f2b38;background:linear-gradient(110deg,#8a95a2,#dfe5ea 42%,#fff 50%,#dfe5ea 58%,#8a95a2);background-size:250% 100%;border-color:#6f7b88}.htt-hg3{color:#fff;background:linear-gradient(135deg,#7d1438,#c63a6c 55%,#7d1438);border-color:#e88aac;box-shadow:0 0 6px rgba(198,58,108,.45)}.htt-hg4{color:#6e4f0c;background:linear-gradient(135deg,#efe7d2,#fffdf6 50%,#e6dcc2);border-color:#d4a93a;box-shadow:0 0 0 1px #f3e2a8,0 0 8px rgba(212,169,58,.45)}.htt-hg5{color:#f6d36a;text-shadow:0 0 6px rgba(246,211,106,.7);border:2px solid transparent;background:linear-gradient(110deg,#15110c 40%,#3d2f12 50%,#15110c 60%) padding-box,linear-gradient(90deg,#ff6e6e,#ffc450,#82d664,#5ab8ec,#9678ff,#ff6ecd,#ff6e6e) border-box;background-size:250% 100%,300% 100%;box-shadow:0 0 10px rgba(246,211,106,.45)}.htt-hg5::after{content:"✦";position:absolute;top:-7px;right:-4px;font-size:11px;color:#ffe9a0;text-shadow:0 0 5px #ffd25a}.htt-xh-dong.htt-hg2{animation:htt-kim 3.6s ease-in-out infinite}.htt-xh-dong.htt-hg3{animation:htt-hong 2.6s ease-in-out infinite alternate}.htt-xh-dong.htt-hg4{animation:htt-ngoc 3s ease-in-out infinite alternate}.htt-xh-dong.htt-hg5{animation:htt-hgcau 6s linear infinite}.htt-xh-dong.htt-hg5::after{animation:htt-sao 1.8s ease-in-out infinite}@keyframes htt-hgcau{to{background-position:250% 0,300% 0}}@keyframes htt-hong{from{box-shadow:0 0 3px rgba(198,58,108,.3)}to{box-shadow:0 0 11px 1px rgba(198,58,108,.65)}}@keyframes htt-ngoc{from{box-shadow:0 0 0 1px #f3e2a8,0 0 4px rgba(212,169,58,.3)}to{box-shadow:0 0 0 1px #f3e2a8,0 0 12px rgba(212,169,58,.7)}}@keyframes htt-sao{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}@media (prefers-reduced-motion:reduce){.htt-xh,.htt-xh::after{animation:none!important}}.htt-hh-loe{animation:htt-loe 1.1s ease-out 1!important}.htt-cn-nhan{background:linear-gradient(110deg,#2f6b3a 40%,#8fd99a 50%,#2f6b3a 60%)!important;background-size:250% 100%!important;animation:htt-kim 3.4s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.htt-cn-nhan{animation:none}}@keyframes htt-khi{to{background-position:-200% 0}}@keyframes htt-kim{0%{background-position:100% 0}70%,100%{background-position:-150% 0}}@keyframes htt-vien{from{box-shadow:0 0 0 1.5px #7fd6df}to{box-shadow:0 0 0 1.5px #7fd6df,0 0 8px #5cc6d1}}@keyframes htt-hao{from{box-shadow:0 0 3px 0 rgba(150,80,200,.35)}to{box-shadow:0 0 11px 2px rgba(150,80,200,.65)}}@keyframes htt-loe{0%{filter:brightness(2.2)}100%{filter:brightness(1)}}@media (prefers-reduced-motion:reduce){.htt-hh{animation:none!important}}@keyframes htt-rung{0%,100%{transform:translateX(0)}20%{transform:translateX(-2px)}40%{transform:translateX(2px)}60%{transform:translateX(-1px)}}'; document.head.append(st); });
setTimeout(() => safe(() => kiemBanMoi(false)), 2500);
setInterval(() => safe(() => { if (!AUTO.choTay || AUTO.on) return; const r = runNow(); if (!r || r.ketThuc) { AUTO.choTay = false; return; } if (r.active || r.tran || r.bienCo || r.truyDuoi || r.realmTrip) return; AUTO.choTay = false; autoStart(true); }), 3000);
{ let n = 0; const tiep = () => safe(() => { if (!CFG.sanDang || AUTO.on) return; const r = runNow(); if (!r || r.ketThuc) return; if (cnBan() || r.realmTrip) { if (++n < 30) setTimeout(tiep, 10000); return; } autoStart(true); toast('🗡 Tự săn chạy tiếp'); }); setTimeout(tiep, 6000); }
setInterval(() => safe(() => { if (!document.hidden && Date.now() - cnLan >= CN_GIO) kiemBanMoi(false); }), 10 * 60 * 1000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && Date.now() - cnLan >= CN_GIO) setTimeout(() => safe(() => kiemBanMoi(false)), 4000); });
setTimeout(() => safe(() => { const api = cnApi(); const c = api && api.co(); if (!c) return;
if (c.toi === VER && !c.bao) { api.co({ ...c, bao: true }); CNV.flash = Date.now(); cnDoi(); setTimeout(() => { CNV.flash = 0; cnDoi(); }, 6500); }
if (c.ve && !c.baoVe) { api.co({ ...c, baoVe: true }); notify('mod', 've|' + c.ve, '↩ Đã quay về bản ' + c.ve, (c.ly ? 'Lý do: ' + c.ly + '. ' : '') + 'Mod tự quay về bản cũ để game chạy ổn.', { open: ['them', 'gt'], lv: 'do' }); } }), 3000);
if (!CFG.sl433) { CFG.sl433 = 1; CFG.saoLuu = false; saveCfg(); }
if (CFG.cnCho && !cnLon(CFG.cnCho.ver, VER)) { delete CFG.cnCho; saveCfg(); }
if (CFG.baoBanMoi !== undefined) { delete CFG.baoBanMoi; saveCfg(); }
const CG_NA = 4;
async function hoiChac(tieu, chu) {
const w = WIN.el; if (w) w.style.display = 'none';
let ok = null; try { ok = await TT.ui.confirm({ title: tieu, text: chu }); } catch (e) { ok = null; }
if (ok === null || ok === undefined) ok = window.confirm(tieu + '\n' + chu);
if (w && WIN.el === w) w.style.display = 'flex'; return !!ok;
}
function datHeLo(v, tuTat) {
CFG.heLo = !!v; CFG.heLoKiep = ''; AUC.sig = ''; saveCfg(); cdChay('map', redrawMap); CTX_RUN = null; DATA_VER++; safe(xoaHL);
if (tuTat) notify('mod', 'helo_tat|' + seedKey(), '🔮 Hé lộ đã tự tắt', 'Kiếp mới bắt đầu. Lên Nguyên Anh để mở lại.', { open: ['them', 'gt'], lv: 'nk' });
}
const heLoTheoKiep = () => { if (!CFG.heLo431) { CFG.heLo431 = 1; CFG.heLo = true; CFG.dinhVi = false; CFG.sangMap = false; CFG.heLoKiep = ''; saveCfg(); cdChay('map', redrawMap); CTX_RUN = null; DATA_VER++; } };
function nhacDau(a, ctx, noi) {
const cg = safe(() => ctx.run.nhanVat.canhGioi, 0) || 0; const sk = seedKey(); CFG.anNhac = CFG.anNhac || {};
const dong = (key, chu, nut) => { if (CFG.anNhac[key] === sk) return; const r = el('div', 'display:flex;align-items:center;gap:6px;padding:6px 8px;margin-bottom:4px;border:1px dashed #8a6fb0;border-radius:8px;background:rgba(106,61,138,.06);' + F(13));
r.append(el('div', 'flex:1;min-width:0', chu)); if (nut) r.append(nut); r.append(btn('✕', () => { CFG.anNhac[key] = sk; saveCfg(); r.remove(); }, 'nut-nho')); a.append(r); };
if (false) dong('helo_' + noi, '🔮 Bật Hé lộ để thấy thêm ' + (noi === 'db' ? 'dị bảo' : noi === 'bc' ? 'bí cảnh' : 'sự kiện') + ' game giấu', btn('📍 Đi tới', () => { CFG.nhayHeLo = 1; moMucCD(['them', 'gt']); }, 'nut-nho'));
else if (noi === 'db' && cg < CG_NA) dong('db_na', '💎 Phần lớn dị bảo cần ' + (safe(() => realmName(CG_NA, 0).replace(/ Sơ kỳ$/, ''), 'Nguyên Anh')) + ' · đạo hữu lo đột phá trước nhé', null);
}
const moMucCD = (o) => { CFG.nhom = o[0]; CFG.sub = CFG.sub || {}; CFG.sub['g_' + o[0]] = o[1]; saveCfg(); for (const l of [...LIVE]) safe(() => l.open && l.open(o[0], o[1])); };
setInterval(() => safe(() => { if (document.hidden || quiet() || !safe(() => TT && TT.state, null)) return; const r = runNow(); if (!r) return; heLoTheoKiep(); const cg = r.nhanVat?.canhGioi || 0; const sk = seedKey();
if (cg >= 2 && CFG.cheDo !== 'tt' && !CFG.goiYTT) { CFG.goiYTT = 1; saveCfg(); notify('mod', 'goi_tt', '🌱 Đạo hữu đã lên Trúc Cơ', 'Quen game rồi thì chuyển Thành thạo cho gọn nhé (đổi lại lúc nào cũng được) · Thêm → Cài đặt → Chế độ.', { open: ['them', 'gt'], lv: 'vang' }); }
if (cg >= 3 && CFG.cheDo !== 'tt' && !CFG.giuTanThu && !CFG.tuTT) { CFG.tuTT = 1; CFG.cheDo = 'tt'; saveCfg(); safe(rebuildAll); notify('mod', 'tu_tt', '🎯 Đã tự chuyển Thành thạo', 'Đạo hữu đã lên Kết Đan nên Mèo ẩn bớt chỉ dẫn cho gọn. Muốn giữ Tân thủ: Thêm → Cài đặt → Chế độ → Về Tân thủ.', { open: ['them', 'gt'], lv: 'vang' }); }
if (false && CFG.nhacHeLo !== sk) { CFG.nhacHeLo = sk; saveCfg(); notify('mod', 'helo|' + sk, '🔮 Chúc mừng đạo hữu kết Nguyên Anh!', 'Bật Hé lộ để thấy dị bảo, bí cảnh, sự kiện game đang giấu (chỉ kiếp này) · Thêm → Cài đặt → Hé lộ.', { open: ['them', 'gt'], lv: 'vang' }); }
}), 8000);
function nhacSaoLuu(key, chu, dieuKien) {
if (!dieuKien || CFG.nhacSL === false) return null; const nam = safe(() => runNow().nam, 0) || 0; if (CFG.slGanNhat && Math.abs(nam - CFG.slGanNhat) < 2 && CFG.slSeed === seedKey()) return null;
const r = el('div', 'display:flex;align-items:center;gap:6px;padding:5px 8px;border:1px dashed #b9a98a;border-radius:8px;' + F(13)); r.append(el('div', 'flex:1;min-width:0', '💾 ' + chu));
r.append(btn('💾 Sao lưu', async () => { const ok = await saoLuu('tay'); if (ok) { CFG.slGanNhat = nam; CFG.slSeed = seedKey(); saveCfg(); r.replaceChildren(el('div', S.sub, '✓ Đã sao lưu kiếp · khôi phục ở Thêm → Cài đặt → Sao lưu kiếp')); } else toast('Chưa sao lưu được.'); }, 'nut-nho')); return r;
}
const modTuDongKhac = () => safe(() => (window.tuTienMods || []).filter((m) => m && m.id && !/^ho_tro_tan_thu_hd/.test(m.id) && /tr(ợ|o) ?l(ý|y)|auto|t(ự|u) ?(săn|san)|reroll|kinh m(ạ|a)ch/i.test(String(m.name || '') + ' ' + m.id)).map((m) => m.name || m.id), []) || [];
async function moLink(url, ten, them) { if (!(await hoiChac('Mở ' + ten + '?', (them ? them + ' ' : '') + 'Trang sẽ mở ở thẻ mới, game vẫn giữ nguyên.'))) return false; safe(() => window.open(url, '_blank', 'noopener')); return true; }
return {
id: ID, name: NAME, version: VER, apiVersion: 1,
ready(tt, mod) {
TT = tt; MOD = mod;
safe(() => { window.__httDiag = (x) => (x === "san" ? { on: AUTO.on, why: AUTO.why, key: AUTO.whyKey, log: AUTO.log.slice(0, 25).map((y) => y.t) } : x === "lk" ? safe(() => lkList(ctxNow()).list.slice(0, 15).map((y) => [y.slot, y.q, y.ti, y.d]), null) : { act: ACT.slice(-40), err: ERR.slice(-10), tat: { ...DISABLED } }); });
const ui = (mod && mod.ui) || tt.ui;
safe(() => ui.addPanel({ id: PANEL, title: 'Hộ Đạo', icon: FAB_CAT, mount(host) { render(host); } }));
safe(mountFab); safe(applyEye);
setTimeout(() => safe(() => { const laBan2 = (m) => m && m.id === 'ho_tro_tan_thu' && /^2\./.test(String(m.version || ''));
for (const m of (window.tuTienMods || []).filter(laBan2)) notify('mod', 'ban2|' + m.version, '😼 Ồ, đạo hữu đang giữ bản ' + m.version + ', vũ khí siêu cấp của Mèo Lão Tổ!', 'Khá lắm, hai bản chung sống hòa thuận, cứ thế mà tu nha~ 🐾', { lv: 'vang' });
const ms = (window.tuTienMods || []).filter((m) => m && m.id && m.id !== 'ho_tro_tan_thu_hd' && !laBan2(m) && /t(â|a)n th(ủ|u)/i.test(String(m.name || '')));
const khac = (window.tuTienMods || []).filter((m) => m && m.id && !/^ho_tro_tan_thu_hd/.test(m.id) && /tr(ợ|o) ?l(ý|y)|auto|t(ự|u) ?(săn|san)|reroll|kinh m(ạ|a)ch/i.test(String(m.name || '') + ' ' + m.id));
if (khac.length) notify('mod', 'trung|' + khac.map((m) => m.id).join(','), 'Có mod khác cũng tự động hóa', khac.map((m) => m.name || m.id).join(', ') + ': đừng bật tự săn, roll hay tự xếp kinh mạch ở cả 2 mod cùng lúc để khỏi giành nhau. Chỉ báo một lần.', { open: ['them', 'gt'] });
if (!ms.length && notiList().some((x) => x.k === 'bancu')) { NOTI = notiList().filter((x) => x.k !== 'bancu'); notiSave(); notiPaint(); }
if (ms.length) notify('mod', 'bancu', 'Còn bản Hỗ Trợ Tân Thủ cũ đang bật', ms.map((m) => m.name).join(', ') + ': vào Cấu hình → Mods gỡ bản cũ rồi tải lại trang, để khỏi chạy trùng.', { open: ['them', 'hd'] }); }), 4000);
if (!CFG.ban3) { CFG.ban3 = 1; CFG.heLo = false; CFG.dinhVi = false; CFG.sangMap = false; CFG.map = { hen: false, canh: false, dibao: false, thu: false }; if (CFG.daChao) CFG.tour = 3; saveCfg(); }
if (!CFG.daChao) setTimeout(() => safe(() => { CFG.daChao = VER; CFG.nhom = 'them'; CFG.sub['g_them'] = 'hd'; saveCfg(); if (!WIN.el) WIN.open(null); }), 2500);
else if (CFG.daChao !== VER) { CFG.daChao = VER; saveCfg(); feed('Đã lên ' + NAME_FULL + '. Xem Thêm → Hướng dẫn → Có gì mới.'); }
safe(() => tt.on('breakthrough', () => safe(() => { const ctx = ctxNow(); if (!ctx) return; const cg = ctx.run.nhanVat.canhGioi | 0;
if (cg <= (CFG.traCg | 0)) return; const truoc = CFG.traCg; CFG.traCg = cg; saveCfg(); if (truoc === undefined || cg < 2) return;
if (CFG.nhacTra === false || CFG.daThamUH || (CFG.traDem | 0) >= 3 || Date.now() - (CFG.traLuc || 0) < 30 * 864e5 || !CFG.dungLT) return;
CFG.traDem = (CFG.traDem | 0) + 1; CFG.traLuc = Date.now(); saveCfg();
feed('Đột phá ' + realmName(cg, 0) + ' thành công! Đường tu còn dài, Mèo vẫn đồng hành 🐱 (Thêm → Ủng Hộ có chén trà nếu đạo hữu muốn)'); })));
safe(() => ui.addSlot('mapLayer', { id: ID + '_map', mount(layer) { LAYER = layer; cdChay('map', redrawMap); return () => { LAYER = null; }; } }));
safe(() => ui.addSlot('placeInfo', { id: ID + '_noi', mount(host, t2, slot) {   // 1 dòng, không có gì thì không hiện
const ctx = ctxNow(); if (!ctx) return; const s = slot || ctx.run.viTri;
const here = buildHen(ctx).filter((e) => e.slot === s && (e.biet || CFG.heLo)).sort((x, y) => x.hen - y.hen); const w = auctionHits(ctx).filter((h) => h.slot === s).sort((x, y) => x.nam - y.nam);
const bits = []; if (here[0]) bits.push(here[0].ten + ' còn ' + yrs(here[0].hen - ctx.run.nam)); if (w[0]) bits.push('đấu giá năm ' + Math.floor(w[0].nam) + ' có ' + itemName(ctx, w[0].id) + ' 🐾');
const them = here.length + w.length - bits.length; if (!bits.length) return;
host.append(el('div', S.sub, '🐱 ' + bits.join(' · ') + (them > 0 ? ' · +' + them : '')));
} }));
safe(() => ui.addSlot('npcCard', { id: ID + '_npc', mount(host, t2, npcId) {
const ctx = ctxNow(); const n = ctx?.run?.npc?.[npcId]; if (!n) return;
const ri = relInfo(npcId); const slot = ri?.place?.slot; const ty = slot && n.song !== false ? travelY(ctx, slot) : null;
const lab = (DANH_PHAN.find((d) => d[0] === n.danhPhan) || [0, n.danhPhan || 'chưa quen'])[1];
host.append(el('div', S.sub, '🐱 ' + lab + ' · hảo cảm ' + Math.round(n.haoCam || 0) + (ty !== null ? ' · cách ' + yrs(ty) : '')));
} }));
const tiLeThat = EV_API.tiLeThat = (c) => yen(() => { const ev = TT.game.encounterView(); const act0 = TT.game.state.run.active; const def = TT.game.env.content.encounters.get(ev.id); if (!def) return null;
const goc = []; const seen = new WeakSet(); const walk = (o, d) => { if (!o || typeof o !== 'object' || d > 6 || seen.has(o)) return; seen.add(o); if (o.check && typeof o.text === 'string') goc.push(o); for (const v of Array.isArray(o) ? o : Object.values(o)) walk(v, d + 1); };
walk(def.choices, 0); walk(def.scenes, 0); const raw = String(c.text || '').replace(/<[^>]*>/g, '').replace(/[\ue000-\uf8ff]/g, '').trim();
const m = goc.find((g) => new RegExp('^' + g.text.replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\\?\{[^}]*\\?\}/g, '.+')).test(raw)); if (!m) return null;
const CK = C('kernel/checks'); const ok = CK.checkChance({ ...ctxNow(), enc: act0 }, m.check); const mot = CK.partialChance ? CK.partialChance(ok) : 0; return { ok, mot, bai: Math.max(0, 1 - ok - mot) }; }, null);
const chuOf = (s) => norm(String(s || '').replace(/<[^>]*>/g, ' ').replace(/[\ue000-\uf8ff]/g, ' ')).split(/[^a-z\u00c0-\u1ef9]+/i).filter((w) => w.length > 1);
const khopLC = (txt, list) => { const a = chuOf(txt); if (!a.length) return null; let best = null, bs = 0;
for (const x of list) { const b = chuOf(x.text); if (!b.length) continue; let pre = 0; while (pre < a.length && pre < b.length && a[pre] === b[pre]) pre++; const chung = a.filter((w) => b.includes(w)).length; const sc = pre * 2 + chung - Math.abs(a.length - b.length) * 0.3; if (pre >= 1 && sc > bs) { bs = sc; best = x; } }
return best; };
const veI = () => { if (document.hidden || CFG.suKienI === false) return; if (!safe(() => TT.state().run?.active, null)) return; const ev = safe(() => TT.game.encounterView(), null); if (!ev || ev.done || !Array.isArray(ev.choices)) return;
const coCheck = ev.choices.filter((c) => c.available && typeof c.chance === 'string' && c.chance); if (!coCheck.length) return;
for (const nut of document.querySelectorAll('.lua-chon-nut, .lua-chon-hang')) { if (nut.querySelector('.htt-ec') || (nut.parentElement && nut.parentElement.querySelector(':scope > .htt-ec')) || nut.closest('.htt-win')) continue; const b0 = nut.querySelector('button'); if (!b0) continue;
const c0 = khopLC(b0.textContent, ev.choices); const c = c0 && coCheck.includes(c0) ? c0 : null; if (!c) continue;
const pT = safe(() => tiLeThat(c), null); const soP = parseFloat(String(c.chance).replace(',', '.')); const dangLuuY = pT ? pT.bai >= 0.2 : /%/.test(c.chance) ? soP < 80 : /khó|vừa|phó mặc/i.test(c.chance);
if (!dangLuuY) continue; const host = nut; if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
const i0 = el('span', 'position:absolute;right:6px;top:50%;transform:translateY(-50%);display:grid;place-items:center;width:22px;height:22px;cursor:pointer;color:var(--chu-do,#7a1f1a);font:italic 700 12px/1 Georgia,serif;border:1px solid var(--chu-do,#7a1f1a);border-radius:50%;background:var(--giay,#f3ead6);z-index:2', 'i'); i0.className = 'htt-ec';
i0.onclick = (e) => { e.stopPropagation(); e.preventDefault(); const nv0 = safe(() => TT.game.state.run.nhanVat, null); const tt0 = Math.round(safe(() => fn('character/stats', 'effectiveStat')(nv0, 'than_thuc', TT.game.env.content), 0) || 0);
const lab = c.chance; let t = '🧠 Thần thức ' + tt0 + ' · ' + (/%/.test(lab) ? 'game báo thành ' + lab : /phó mặc/.test(lab) ? 'dưới 15: game không cho đoán' : 'game báo "' + lab + '" (dễ ≥70% · vừa 40–69% · khó <40%)');
if (CFG.heLo) { const p = pT || tiLeThat(c); if (p) t = '✅ Thành ' + Math.round(p.ok * 100) + '% · ◐ Một phần ' + Math.round(p.mot * 100) + '% · ❌ Bại ' + Math.round(p.bai * 100) + '%\n' + t; }
showTip(i0, t); act('xem ⓘ sự kiện'); };
hoverMo(i0, (e) => i0.onclick(e)); host.append(i0); } };
xoaHL = () => { for (const x of document.querySelectorAll('.htt-eb,.htt-el')) x.remove(); for (const h of document.querySelectorAll('.lua-chon-hang[data-htt]')) { h.removeAttribute('data-htt'); h.removeAttribute('data-htt-co'); h.removeAttribute('data-htt-bo'); h._httGo = 0; } };
const kieuHL = () => (CFG.heLoKieu === 'dau' ? 'dau' : 'chu');
let HL_CHAN = 0;
document.addEventListener('click', (e) => { if (Date.now() > HL_CHAN) return; const t = e.target; if (!t || !t.closest || t.closest('.htt-eb,.htt-el')) return; if (t.closest('.lua-chon-hang')) { e.stopPropagation(); e.preventDefault(); } }, true);
const giuCham = (node, mo) => { const chan = (e) => { e.stopPropagation(); HL_CHAN = Date.now() + 600; };
for (const k of ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart']) node.addEventListener(k, chan, { passive: true });
node.addEventListener('touchend', (e) => { e.stopPropagation(); e.preventDefault(); HL_CHAN = Date.now() + 600; safe(() => mo(e)); }, { passive: false });
node.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); HL_CHAN = Date.now() + 600; safe(() => mo(e)); }); };
const gonHL = () => CFG.heLoMuc !== 'du';
const dongLoc = (pl, p, rui) => { const g = gonHL(); const L = pl.dong.filter((d) => g ? (d[0] !== 'trong' && d[0] !== 'danh' && d[0] !== 'khoa' && !(d[0] === 'hai' && p && p.bai < 0.2 && d[1].replace(/^⚠️ /, '').split(' · ').every((x) => /nếu bại$/.test(x)))) : (d[0] !== 'khoa' && d[2] !== 'rong'));
if (RUI_MAU[rui]) for (let i = 0; i < L.length; i++) if (/^⚔️/.test(L[i][1])) L[i] = [L[i][0], L[i][1], L[i][2], RUI_MAU[rui]];
const kho = rui === 'hiem' || rui === 'tu_dia'; if (kho && !L.some((d) => d[0] === 'danhManh')) L.push(['danhManh', '⚔️ ' + RUI_TEN[rui]]); else if (rui === 'unknown' && L.some((d) => d[2] === 'T')) L.push(['danh', '⚔️ ?']);
const nB = g ? 0.2 : 0.05; if (p && p.bai >= nB) L.push([p.bai >= 0.3 ? 'hai' : 'danh', 'bại ' + Math.round(p.bai * 100) + '%']); return L; };
const dongChu = (L) => { const f = document.createDocumentFragment(); L.forEach((d, i) => { if (i) f.append(el('span', 'color:#9a8f80', ' · ')); segHL(i ? d[1].replace(/^(💎|🎁|⚔️|⚠️)\s*/, '') : hoaDau(d[1]), d[3] || LC_MAU[d[0]][2], 2, f); }); return f; };
const khoaHang = (h) => { const b = h.querySelector('button'); return b ? String(b.textContent || '').trim().slice(0, 60) : ''; };
const hangMoi = () => [...document.querySelectorAll('.lua-chon-hang')].filter((h) => { if (h.closest('.htt-win') || h.hasAttribute('data-htt-bo')) return false; if (h.getAttribute('data-htt') !== khoaHang(h)) return true;
if (h.getAttribute('data-htt-co') === '1' && !h.querySelector(':scope > .htt-el, :scope > .htt-eb')) { h._httGo = (h._httGo || 0) + 1; if (h._httGo >= 2) { h.setAttribute('data-htt-bo', '1'); act('mod khác gỡ dấu hé lộ'); return false; } return true; } return false; });
const QUEN_LUOT = new Set(); CFG.quen = CFG.quen || {};
const veThuong = () => { if (document.hidden || !CFG.heLo) return; const hangs = hangMoi(); if (!hangs.length) return;
const act0 = safe(() => TT.state().run?.active, null); if (!act0) return;
const ev = safe(() => TT.game.encounterView(), null); if (!ev || ev.done || !Array.isArray(ev.choices)) return; const ct = TT.game.env.content; const def = safe(() => ct.encounters.get(ev.id), null); if (!def) return;
const nhieu = ev.choices.length >= 2; const kieu = kieuHL(); const TRUNG_HL = new Map();
const defs = choiceDefs(def); const sach = (s) => String(s || '').replace(/<[^>]*>/g, '').replace(/[-]/g, '').trim(); const vars = act0.vars || {}; const cg = safe(() => TT.state().run.nhanVat.canhGioi, 0) || 0;
const luot = (act0.slot || '') + '|' + Math.floor((safe(() => TT.state().run.nam, 0) || 0) * 120);
for (const hang of hangs) { const b0 = hang.querySelector('button'); if (!b0) continue; for (const x of hang.querySelectorAll(':scope > .htt-eb, :scope > .htt-el')) x.remove(); hang.setAttribute('data-htt', khoaHang(hang)); hang.setAttribute('data-htt-co', '0'); if (!nhieu) continue;
const c = khopLC(b0.textContent, ev.choices); if (!c) continue; const d0 = defs.find((x) => x.re.test(sach(c.text)));
if (!d0 && c.available !== false) continue;
const pl = phanLoaiLC(ct, d0 ? d0.o : null, vars, cg, c.available, c.risk && c.risk.level, def); const M0 = LC_MAU[pl.tier]; const M = pl.tier.startsWith('danh') && RUI_MAU[c.risk && c.risk.level] ? [M0[0], M0[1], RUI_MAU[c.risk.level]] : M0; const p = c.chance && EV_API.tiLeThat ? safe(() => EV_API.tiLeThat(c), null) : null;
const rui = c.risk && c.risk.level; const L = dongLoc(pl, p, rui); if (!L.length) continue;
const quan = L.some((d) => d[0] === 'kc' || d[0] === 'hai' || d[0] === 'danhManh'); const qk = ev.id + '|' + sach(c.text).slice(0, 40) + '|' + L.map((d) => d[1]).join('/').slice(0, 80);
if (!QUEN_LUOT.has(qk + '|' + luot)) { QUEN_LUOT.add(qk + '|' + luot); CFG.quen[qk] = (CFG.quen[qk] || 0) + 1; const ks = Object.keys(CFG.quen); if (ks.length > 300) for (const k of ks.slice(0, ks.length - 300)) delete CFG.quen[k]; saveCfg(); }
const thuGon = !quan && CFG.quen[qk] > 3; hang.setAttribute('data-htt-co', '1');
const mo = (node) => () => { showTip(node, nodeLC(pl, p, rui)); act('xem dấu lựa chọn'); const bx = TIP; if (bx && !safe(() => matchMedia('(hover: hover) and (pointer: fine)').matches, false)) setTimeout(() => { if (TIP === bx) hideTip(); }, 2000); };
const kenMod = [...hang.children].some((x) => !x.classList.contains('lua-chon-nut') && !/(^|\s)htt-/.test(String(x.className || '')) && getComputedStyle(x).position === 'absolute');
if (kieu === 'chu' || kenMod) {
const r0 = hang.getBoundingClientRect(); const lech = Math.max(6, Math.round(b0.getBoundingClientRect().left - r0.left + (parseFloat(getComputedStyle(b0).paddingLeft) || 10)));
const ln = el('div', 'margin:0 8px 5px ' + lech + 'px;padding:1px 0;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;cursor:pointer;font-weight:400;line-height:1.3;color:' + M[2] + ';' + F(12) + (thuGon ? ';opacity:.6' : '')); ln.className = 'htt-el';
const lk = L.map((d) => d[1]).join('/'); const trung = TRUNG_HL.get(lk); if (!trung) TRUNG_HL.set(lk, hangs.indexOf(hang) + 1);
if (thuGon) ln.textContent = ((L[0][1].match(/^(💎|🎁|⚔️|⚠️)/) || ['•'])[0]) + ' …'; else if (trung) { ln.textContent = '○ Giống lựa chọn ' + trung; ln.style.opacity = '.6'; ln.style.color = LC_MAU.trong[2]; } else ln.append(dongChu(L));
giuCham(ln, mo(ln)); hoverMo(ln, mo(ln)); hang.append(ln); continue; }
if (getComputedStyle(hang).position === 'static') hang.style.position = 'relative';
const r = hang.getBoundingClientRect(); const rg = document.createRange(); rg.selectNodeContents(b0); const tr = rg.getBoundingClientRect(); const icG = gonHL() && !pl.manh ? (pl.ic.replace(/⚔️/g, '') || '❌') : pl.ic; const chat = tr.right > r.right - 34 * (icG.length > 2 ? 2 : 1) - 14;
const mk = el('span', 'position:absolute;right:0;top:50%;transform:translateY(-50%);width:40px;height:40px;display:grid;place-items:center;cursor:pointer;z-index:2;-webkit-tap-highlight-color:transparent'); mk.className = 'htt-eb'; mk.title = 'Hé lộ: chạm để xem';
const ic = chat ? (['💎', '🎁', '⚔️', '⚠️', '○', '⚪'].find((x) => icG.startsWith(x)) || icG) : icG;
const vis = el('span', (thuGon ? 'opacity:.55;' : '') + 'display:flex;gap:1px;align-items:center;justify-content:center;min-width:' + (chat ? 20 : 24) + 'px;height:' + (chat ? 20 : 24) + 'px;padding:0 3px;border-radius:12px;line-height:1;pointer-events:none;font-size:' + (chat ? 11 : 13) + 'px;background:' + M[0] + ';border:1.5px solid ' + M[1] + (pl.tier === 'kc' ? ';box-shadow:0 0 6px #e8b93a' : ''), ic);
mk.append(vis); giuCham(mk, mo(mk)); hoverMo(mk, mo(mk)); hang.append(mk); } };
let HL_RAF = 0; safe(() => new MutationObserver(() => { if (HL_RAF) return; HL_RAF = requestAnimationFrame(() => { HL_RAF = 0; safe(ganNutBan); cdChay('tran', ganTranDK); if (!CFG.heLo) return; if (document.querySelector('.lua-chon-hang') && hangMoi().length) cdChay('helo', veThuong); }); }).observe(document.body, { childList: true, subtree: true }));
setInterval(() => { if (TIP && TIP_SRC && !TIP_SRC.isConnected) hideTip(); if (document.hidden || quiet()) return; cdChay('helo', veThuong); }, 800);
setInterval(() => { if (!document.hidden && !quiet()) ranh(() => safe(kiemSuKienLon)); }, 15000);
const on = (ev, f) => { try { tt.on(ev, (p) => { try { f(p); } catch (e) { note(e); } }); } catch (e) { if (!/Không có sự kiện|no such event|unknown event/i.test(String((e && e.message) || e))) note(e); } };
for (const ev of ['timePass', 'travel', 'worldEvent', 'encounterEnd', 'runStart']) on(ev, scheduleCheck);
on('realmTripStarted', (p) => { CTX_RUN = null; if (CFG.saoLuu === true) saoLuu('bi_canh'); else toast('💾 Vào bí cảnh: nên sao lưu trước (Thêm → Cài đặt → Sao lưu).'); const v = safe(() => TT.game.realmTripView(), null);
notify('bc', 'bcv|' + (p && p.slot) + '|' + Math.floor(safe(() => runNow().nam, 0) || 0), 'Đã vào ' + ((v && v.name) || 'bí cảnh'), 'Hạn ' + ((p && p.days) || (v && v.limit) || '?') + ' ngày. Mở mod → Hồng Trần → Bí cảnh xem cách ra, đại cơ duyên, đặc điểm.', { open: ['th', 'bc'], lv: 'vang' }); });
on('realmTripEnded', (p) => { CTX_RUN = null; const KQ = { exit: 'ra ở cửa', expelled: 'bị đẩy ra', flood: 'nước về, bị cuốn ra', death: 'bỏ mạng', stuck: 'kẹt, chờ kỳ cửa mở sau' };
feed('Rời bí cảnh: ' + (KQ[p && p.outcome] || (p && p.outcome) || '') + ' sau ' + ((p && p.days) || '?') + ' ngày.');
if (AUTO.choTrip && p && p.outcome !== 'death' && p.outcome !== 'stuck') { AUTO.choTrip = false; setTimeout(() => safe(() => { if (!AUTO.on && !inTrip()) { alog('🌀 Đã ra khỏi bí cảnh: săn tiếp.'); autoStart(true); } }), 2000); } });
setInterval(() => { if (!document.hidden && !quiet()) safe(kiemCheGame); }, 700);
setInterval(() => { if (document.hidden || quiet()) return; safe(kiemSaoLuuDotPha);
safe(() => { const r = runNow(); if (!r || r.ketThuc) return; const tp = r.realmTrip;
if (tp) { const vv = safe(() => TT.game.realmTripView(), null); const td = vv && typeof vv.tideDay === 'number' ? vv.tideDay : null; const day = Number(tp.day) || 0;
if (td !== null && day >= td - 1) notify('bc', 'bctrieu|' + tp.slot + '|' + Math.floor(r.nam), 'Triều Khư: nước sắp dâng', (day < td ? 'Mai nước bắt đầu dâng.' : 'Nước đang dâng.') + ' Lo lên bờ: hết hạn còn ở dưới thì mất bớt đồ hoặc kẹt lại 20 đến 60 năm.', { open: ['th', 'bc'] });
if ((Number(tp.limit) || 0) - day <= 3) notify('bc', 'bchan|' + tp.slot + '|' + Math.floor(r.nam), 'Bí cảnh sắp hết hạn', 'Còn ' + Math.max(0, tp.limit - day) + ' ngày. Lo đường ra kẻo bị đẩy ra hoặc kẹt.', { open: ['th', 'bc'] }); }
const cx = ctxNow(); if (!cx || tp) return; const ds = tkList(cx).filter((x) => x.den > r.nam).sort((p, q) => (p.ty ?? 1e9) - (q.ty ?? 1e9)); if (!ds.length) return; const x = ds[0];
notify('bc', 'tk|' + Math.floor(x.den), x.ten + ' đang mở (' + ds.length + ' cửa)', 'Gần nhất: ' + placeName(cx, x.slot) + (x.ty !== null ? ' (' + diMat(x.ty) + ')' : '') + ' · còn ' + yrs(x.den - r.nam) + ' nữa đóng. Xem hết ở Hồng Trần → Bí cảnh.', { slot: x.slot, het: x.den, lv: 'vang' }); }); }, 10000);
setTimeout(() => safe(kiemBanGame), 8000);
on('npcRealmUp', (p) => onPeople('up', p)); on('npcDied', (p) => onPeople('die', p)); on('npcBond', (p) => onPeople('bond', p)); on('npcDuel', (p) => onPeople('duel', p));
setTimeout(() => cdChay('kiem', runChecks), 1500);
const finger = () => seedKey() + '|' + safe(() => Math.floor(runNow()?.nam), ''); let pollSk = finger(); setInterval(() => { if (document.hidden || quiet()) return; const sk = finger(); if (sk !== pollSk) { pollSk = sk; CTX_RUN = null; scheduleCheck(); } }, 3000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { imLang(3000); scheduleCheck(); } });
window.addEventListener('pageshow', () => { imLang(3000); });
safe(() => mod.log(NAME + ' ' + VER + ' đã nạp (chỉ hỗ trợ, không đổi luật).'));
},
};
/*@HET dang_ky*/
}
if (window.__HTT_DANG_CHAY) return;
window.__HTT_DANG_CHAY = VER_GOC;
const CN_URL = 'https://raw.githubusercontent.com/anhluanqn1992-star/vktt-mod/main/ho-tro-tan-thu';
const LSK = 'mod:' + VA_ID + ':';
const ls = {
get(k, d) { try { const v = localStorage.getItem(LSK + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
set(k, v) { try { if (v == null) localStorage.removeItem(LSK + k); else localStorage.setItem(LSK + k, JSON.stringify(v)); } catch (e) { /* đầy bộ nhớ */ } },
};
const cnUrl = () => { try { return localStorage.getItem(LSK + 'capnhat:url') || CN_URL; } catch (e) { return CN_URL; } };
const cnSo = (v) => String(v || '').split('.').map((x) => +x || 0).concat([0, 0, 0]).slice(0, 3).reduce((a, x) => a * 1000 + x, 0);
const td = (u8) => new TextDecoder().decode(u8);
const enc = (s) => new TextEncoder().encode(s);
const vb = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
const LOI = ls.get('loi', []);
function ghiLoi(noi, e) {
try { const L0 = String((e && (e.stack || e.message)) || e || '').split('\n').map((x) => x.trim().replace(/https?:\/\/[^ )]*\/(mods\/[^ )]*|assets\/[^ )]*)/g, '$1')); const modF = L0.findIndex((x, i) => i > 0 && /mods\/ho_tro/.test(x));
const m = [...new Set([...L0.slice(0, 3), ...(modF > 2 ? [L0[modF]] : [])])].join(' | ').slice(0, 420) + (() => { try { return window.__HTT_MUC ? ' {' + window.__HTT_MUC() + '}' : ''; } catch (x) { return ''; } })();
const last = LOI[LOI.length - 1]; if (last && last.m === m && last.n === noi) { last.c = (last.c || 1) + 1; last.t = Date.now(); }
else LOI.push({ t: Date.now(), n: String(noi || '').slice(0, 40), m, v: VER_GOC });  while (LOI.length > 50) LOI.shift(); if (!ghiLoi._t) ghiLoi._t = setTimeout(() => { ghiLoi._t = 0; ls.set('loi', LOI); }, 10000); } catch (x) { /* bỏ qua */ }
}
window.__HTT_LOI = ghiLoi;
function baoLoiText(them) {
const d = new Date(); const ngay = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() + ' ' + d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0');
const mods = (() => { try { return (window.tuTienMods || []).map((m) => m.id + '@' + m.version).join(', '); } catch (e) { return '?'; } })();
const game = (() => { try { return window.tuTien && (tuTien.gameVersion || tuTien.version) || '?'; } catch (e) { return '?'; } })();
let s = '🐞 Báo lỗi Hỗ Trợ Tân Thủ ' + VER_GOC + ' · game ' + game + ' · ' + ngay + '\nMáy: ' + (() => { const u = navigator.userAgent; const os = /iPhone|iPad/.test(u) ? 'iOS ' + ((u.match(/OS (\d+)/) || [])[1] || '') : /Android/.test(u) ? 'Android ' + ((u.match(/Android (\d+)/) || [])[1] || '') : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'Mac' : 'Linux'; const br = (u.match(/(Edg|CriOS|Chrome|Firefox|FxiOS)\/(\d+)/) || u.match(/Version\/(\d+).*(Safari)/) || []); return os + ' · ' + (br[1] && /\d/.test(br[1]) ? (br[2] || '') + ' ' + br[1] : (br[1] || '') + ' ' + (br[2] || '')).trim(); })() + '\nMod đang bật: ' + mods + '\n' + (them ? them + '\n' : '');
try { const g = [...document.scripts].map((x) => x.src).concat(performance.getEntriesByType('resource').map((x) => x.name)).find((u) => /\/assets\/index-[^/]+\.js/.test(u || '')); s += 'Tệp game: ' + (g ? g.split('/').pop() : '?') + '\n'; } catch (x) { /* bỏ qua */ }
try { s = s.replace(/\nMáy: ([^\n]*)/, (a, m) => '\nMáy: ' + m + ' · ' + innerWidth + '×' + innerHeight); } catch (x) { /* bỏ qua */ }
try { if (window.__HTT_CHITIET) s += window.__HTT_CHITIET() + '\n'; } catch (x) { /* bỏ qua */ }
const nay = LOI.filter((x) => x.v === VER_GOC); const cu = LOI.length - nay.length; const ds = nay.slice(-5).reverse();
s += ds.length ? 'Lỗi gần nhất:\n' + ds.map((x) => { const d0 = new Date(x.t); const gio = String(d0.getHours()).padStart(2, '0') + ':' + String(d0.getMinutes()).padStart(2, '0') + ' ' + d0.getDate() + '/' + (d0.getMonth() + 1);
const m = String(x.m || '').replace(/\s*\|?\s*at\s+([\w$.<>]+)?\s*\(?(?:https?:\/\/[^)\s]*\/)?(?:assets\/|mods\/[^/\s]+\/)?[^)\s:]+:(\d+):(\d+)\)?/g, (a, f, l, c) => ' ← ' + (f || '?') + '@' + l + ':' + c).replace(/Cannot read properties of (\w+) \(reading '([^']+)'\)/, "$1.$2");
let gi = ''; try { gi = window.__HTT_GIAI ? window.__HTT_GIAI(x) : ''; } catch (e) { gi = ''; }
return '• ' + gio + (x.c > 1 ? ' ×' + x.c : '') + ' [' + x.n + '] ' + m + (gi ? '\n  → ' + gi.slice(0, 70) : ''); }).join('\n') : 'Chưa ghi nhận lỗi nào.';
if (cu > 0) s += '\n(' + cu + ' lỗi của bản cũ, đã ẩn)';
try { const tt = window.__HTT_THAOTAC && window.__HTT_THAOTAC(); if (tt) s += '\nThao tác: ' + tt.split('\n').slice(-5).map((x) => x.replace(/^· \d\d:\d\d:\d\d /, '').slice(0, 38)).join(' · '); } catch (x) { /* bỏ qua */ }
return s.slice(0, 900);
}
async function chep(s) {
try { await navigator.clipboard.writeText(s); return true; } catch (e) {
try { const t = document.createElement('textarea'); t.value = s; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok; } catch (x) { return false; } }
}
const dsKhoa = () => { const r = ls.get('khoa', null); return Array.isArray(r) && r.length ? r : [KHOA_CONG]; };
const nhapKhoa = (j) => crypto.subtle.importKey('jwk', { kty: j.kty, crv: j.crv, x: j.x, y: j.y, ext: true }, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
async function kyDung(sig, data, ds) {
if (!sig || !crypto || !crypto.subtle) return false;
for (const k of ds) { try { if (await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, await nhapKhoa(k), vb(sig), data)) return true; } catch (e) { /* chìa khác */ } }
return false;
}
const sha = async (u8) => b64(new Uint8Array(await crypto.subtle.digest('SHA-256', u8)));
const nhanBytes = (k) => enc('HTT-GOI|' + JSON.stringify([k.ver, k.ghi || '', k.moi || [], k.khan || '', k.game || [], k.tep || {}, k.cai || [], k.don || [], k.doiKhoa || null]));
async function kiemNhan(k) {
if (!k || !k.ver || !(k.doi >= 2) || !k.kyGoi) return { ok: false, ly: 'là kiểu cũ, chưa có chữ ký cả gói' };
let ds = dsKhoa(); let doi = null;
if (k.doiKhoa && Array.isArray(k.doiKhoa.moi) && k.doiKhoa.moi.length) {
if (KHOA_DP && await kyDung(k.doiKhoa.ky, enc('HTT-DOI|' + JSON.stringify(k.doiKhoa.moi)), [KHOA_DP])) { ds = k.doiKhoa.moi; doi = k.doiKhoa.moi; }
else return { ok: false, ly: 'lệnh đổi chìa không có chữ ký dự phòng của chủ mod' };
}
return (await kyDung(k.kyGoi, nhanBytes(k), ds)) ? { ok: true, doi } : { ok: false, ly: 'không có chữ ký chủ mod' };
}
async function cnUnzip(buf) {
const u8 = new Uint8Array(buf); const dv = new DataView(buf); let e = -1;
for (let i = u8.length - 22; i >= Math.max(0, u8.length - 66000); i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
if (e < 0) throw new Error('tệp trên mạng không phải gói mod');
const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const out = new Map();
for (let k = 0; k < n; k++) {
if (dv.getUint32(p, true) !== 0x02014b50) throw new Error('gói mod hỏng');
const m = dv.getUint16(p + 10, true), cs = dv.getUint32(p + 20, true), fl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true);
const name = td(u8.subarray(p + 46, p + 46 + fl)); p += 46 + fl + xl + cl; if (name.endsWith('/')) continue;
const ds = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true); const raw = u8.slice(ds, ds + cs); let data;
if (m === 0) data = raw;
else if (m === 8 && typeof DecompressionStream === 'function') data = new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
else throw new Error('gói mod nén kiểu máy này không đọc được');
out.set(name, data);
}
return out;
}
function nhanTuDuoi(u8, from) {
const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength); let e = -1;
for (let i = u8.length - 22; i >= 0; i--) if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; }
if (e < 0) return null;
const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true) - from; if (p < 0) return null;
for (let k = 0; k < n && p + 46 <= u8.length; k++) {
if (dv.getUint32(p, true) !== 0x02014b50) return null;
const m = dv.getUint16(p + 10, true), cs = dv.getUint32(p + 20, true), fl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), lo = dv.getUint32(p + 42, true) - from;
const name = td(u8.subarray(p + 46, p + 46 + fl)); p += 46 + fl + xl + cl;
if (name !== 'ky.json') continue; if (m !== 0 || lo < 0) return null;
const ds = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true); if (ds + cs > u8.length) return null;
try { return JSON.parse(td(u8.subarray(ds, ds + cs))); } catch (x) { return null; }
}
return null;
}
const cnFetch = (opt) => fetch(cnUrl() + (cnUrl().includes('?') ? '&' : '?') + 't=' + Date.now(), Object.assign({ cache: 'no-store' }, opt || {}));
async function kiem() {
let k = null; let dl = 0;
try {
const h = await cnFetch({ method: 'HEAD' }); const len = +h.headers.get('content-length'); dl = len || 0;
if (h.ok && len > 22) { const from = Math.max(0, len - 16384); const r = await cnFetch({ headers: { Range: 'bytes=' + from + '-' + (len - 1) } });
if (r.status === 206) k = nhanTuDuoi(new Uint8Array(await r.arrayBuffer()), from);
else if (r.ok) { const f = await cnUnzip(await r.arrayBuffer()); const kf = f.get('ky.json'); if (kf) k = JSON.parse(td(kf)); } }
} catch (e) { k = null; }
if (!k) { const g = await tai(); return g.nhan; }
const v = await kiemNhan(k); if (!v.ok) throw new Error('Gói trên mạng ' + v.ly + ', mod bỏ qua');
return dl ? { ...k, dl } : k;
}
async function tai() {
const r = await cnFetch(); if (!r.ok) throw new Error('máy chủ trả lỗi ' + r.status);
const files = await cnUnzip(await r.arrayBuffer()); const kf = files.get('ky.json'); const js = files.get('main.js');
if (!kf || !js) throw new Error('Tệp trên GitHub chưa phải bản mới. Nếu vừa tải lên, chờ 5 phút rồi thử lại');
let k; try { k = JSON.parse(td(kf)); } catch (e) { throw new Error('nhãn gói hỏng'); }
const v = await kiemNhan(k); if (!v.ok) throw new Error('Gói trên mạng ' + v.ly + ', mod bỏ qua');
const cai = (k.cai && k.cai.length ? k.cai : ['main.js', 'mod.yaml']);
for (const name of cai) { const f = files.get(name); if (!f || !k.tep || (await sha(f)) !== k.tep[name]) throw new Error('Gói trên mạng bị sửa (' + name + ' sai mã), mod bỏ qua'); }
try { new Function(td(js)); } catch (e) { throw new Error('Bản mới bị lỗi code, giữ bản cũ'); }
return { nhan: k, files, cai, doiKhoa: v.doi };
}
const moDb = (name, ver, up) => new Promise((ok, no) => { const rq = ver ? indexedDB.open(name, ver) : indexedDB.open(name); let moi = false;
rq.onupgradeneeded = () => { if (up) up(rq.result); else { moi = true; try { rq.transaction.abort(); } catch (e) { /* không tạo kho */ } } };
rq.onsuccess = () => { const db = rq.result; if (moi) { db.close(); no(new Error('chưa thấy kho mod của game')); } else ok(db); };
rq.onerror = () => no(new Error('không mở được kho ' + name)); });
const cnKho = async () => { const db = await moDb('tu-tien-mods'); if (!db.objectStoreNames.contains('mods')) { db.close(); throw new Error('chưa thấy kho mod của game'); } return db; };
const cnRieng = () => moDb('htt-cap-nhat', 1, (db) => db.createObjectStore('ban'));
const cnTx = (db, store, mode, f) => new Promise((ok, no) => { const tx = db.transaction(store, mode); const r = f(tx.objectStore(store)); tx.oncomplete = () => ok(r && r.result); tx.onerror = () => no(tx.error || new Error('lỗi ghi')); tx.onabort = () => no(tx.error || new Error('lỗi ghi')); });
const cnBao = () => { try { navigator.serviceWorker?.controller?.postMessage({ type: 'mod-changed', id: VA_ID }); } catch (e) { /* bỏ qua */ } };
async function cai(goi) {
if (!goi || !goi.nhan || !goi.files) throw new Error('gói không có chữ ký chủ mod, không cài');
if (cnSo(goi.nhan.ver) <= cnSo(VER_GOC)) throw new Error('bản trên mạng không mới hơn bản đang dùng');
const kho = await cnKho(); try {
const cu = await cnTx(kho, 'mods', 'readonly', (s) => s.get(VA_ID)); if (!cu) throw new Error('mod không nằm trong kho mod của game (cài bằng tệp hoặc link mới tự cập nhật được)');
const rieng = await cnRieng(); try { await cnTx(rieng, 'ban', 'readwrite', (s) => s.put(cu, 'cu')); } finally { rieng.close(); }
const files = {}; for (const name of goi.cai) files[name] = goi.files.get(name).slice().buffer;
const yaml = goi.files.get('mod.yaml') ? td(goi.files.get('mod.yaml')) : ''; const ten = (yaml.match(/^name:\s*(.+)$/m) || [])[1];
const rec = Object.assign({}, cu, { id: VA_ID, name: (ten || 'Hỗ Trợ Tân Thủ ' + goi.nhan.ver).trim(), version: goi.nhan.ver, files, updatedAt: Date.now() });
if (!rec.url) Object.assign(rec, { url: cnUrl(), source: 'url', label: 'ho-tro-tan-thu' });
await cnTx(kho, 'mods', 'readwrite', (s) => s.put(rec));
} finally { kho.close(); }
if (goi.doiKhoa) ls.set('khoa', goi.doiKhoa);
cnBao(); ls.set('capnhat', { tu: VER_GOC, toi: goi.nhan.ver, t: Date.now(), ok: false, lan: 0, don: goi.nhan.don || [], moi: goi.nhan.moi || [], ghi: goi.nhan.ghi || '' });
return true;
}
async function ve(lyDo) {
const rieng = await cnRieng(); let cu; try { cu = await cnTx(rieng, 'ban', 'readonly', (s) => s.get('cu')); } finally { rieng.close(); }
if (!cu) throw new Error('chưa có bản trước để quay về');
const kho = await cnKho(); try { await cnTx(kho, 'mods', 'readwrite', (s) => s.put(Object.assign({}, cu, { updatedAt: Date.now() }))); } finally { kho.close(); }
cnBao(); ls.set('capnhat', { ve: cu.version, tu: VER_GOC, t: Date.now(), ly: lyDo || '' }); return cu.version;
}
const banCu = async () => { try { const r = await cnRieng(); try { const cu = await cnTx(r, 'ban', 'readonly', (s) => s.get('cu')); return cu ? cu.version : null; } finally { r.close(); } } catch (e) { return null; } };
const VA_MOD = 'ho_tro_tan_thu_hd_va';
function goModVa() { return new Promise((xong) => { let da = false; const fin = (v) => { if (!da) { da = true; xong(v); } };
try { const s = JSON.parse(localStorage.getItem('tu-tien:mods') || 'null'); if (s && typeof s === 'object') { s.enabled = s.enabled || {}; delete s.enabled[VA_MOD]; if (s.options) delete s.options[VA_MOD]; s.order = (s.order || []).filter((x) => x !== VA_MOD); localStorage.setItem('tu-tien:mods', JSON.stringify(s)); } } catch (e) { /* bỏ qua */ }
moDb('tu-tien-mods').then((db) => { if (!db.objectStoreNames.contains('mods')) { db.close(); return fin('khong'); }
const tx = db.transaction('mods', 'readwrite'); const st = tx.objectStore('mods'); const g = st.get(VA_MOD);
g.onsuccess = () => { if (g.result) { st.delete(VA_MOD); tx.oncomplete = () => { db.close(); try { navigator.serviceWorker?.controller?.postMessage({ type: 'mod-changed', id: VA_MOD }); } catch (e) { /* bỏ qua */ } fin('go'); }; } else { tx.oncomplete = () => { db.close(); fin('khong'); }; } };
tx.onerror = () => { db.close(); fin('tat'); }; }, () => fin('khong'));
setTimeout(() => fin('tat'), 4000); }); }
function donDep() {
try { if (ls.get('don41', 0)) return; ['va', 'desau'].forEach((k) => ls.set(k, null)); window.__HTT_VA = []; goModVa().then((c) => { if (c === 'go') ls.set('daGoVa', 1); }); ls.set('don41', 1); } catch (e) { ghiLoi('dọn', e); }
}
function donTheoNhan(ds) { for (const k of ds || []) { try { if (typeof k === 'string' && k.startsWith(LSK)) localStorage.removeItem(k); else if (typeof k === 'string' && !k.includes(':')) ls.set(k, null); } catch (e) { /* bỏ qua */ } } }
function cuuHo(lyDo) {
try {
if (document.getElementById('htt-cuu-ho')) return;
const b = document.createElement('button'); b.id = 'htt-cuu-ho'; b.type = 'button'; b.textContent = '🐱!';
b.title = 'Hỗ Trợ Tân Thủ gặp lỗi';
b.style.cssText = 'position:fixed;right:14px;bottom:90px;z-index:2147483000;width:52px;height:52px;border-radius:50%;border:2px solid #fff;background:#7a1f1a;color:#fff;font:700 18px/1 sans-serif;box-shadow:0 2px 8px rgba(0,0,0,.35);cursor:pointer';
const hop = document.createElement('div');
hop.style.cssText = 'position:fixed;right:14px;bottom:150px;z-index:2147483000;max-width:300px;padding:12px;background:#f3ead6;color:#2b2b2b;border:2px solid #7a1f1a;border-radius:10px;font:14px/1.45 sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3);display:none';
const nut = (t, f) => { const x = document.createElement('button'); x.type = 'button'; x.textContent = t; x.style.cssText = 'display:block;width:100%;margin-top:6px;min-height:40px;border:1px solid #7a1f1a;border-radius:6px;background:#fff8ec;color:#7a1f1a;font:600 14px sans-serif;cursor:pointer'; x.onclick = f; return x; };
const tin = document.createElement('div'); tin.textContent = 'Hỗ Trợ Tân Thủ ' + VER_GOC + ' gặp lỗi khi chạy: ' + String(lyDo || '').slice(0, 120) + '. Game vẫn chơi bình thường.';
const kq = document.createElement('div'); kq.style.cssText = 'margin-top:6px;color:#7a1f1a;font-size:13px';
hop.append(tin,
nut('📋 Chép báo lỗi', async () => { kq.textContent = (await chep(baoLoiText('Cứu hộ: ' + lyDo))) ? 'Đã chép. Dán vào Discord hoặc FB của group.' : 'Không chép được.'; }),
nut('↩ Về bản trước', async () => { try { const v = await ve('cứu hộ'); kq.textContent = 'Đã về bản ' + v + '. Đang tải lại…'; setTimeout(() => location.reload(), 600); } catch (e) { kq.textContent = String(e.message || e); } }),
nut('🔄 Cập nhật bản mới', async () => { kq.textContent = 'Đang kiểm…'; try { const g = await tai(); if (cnSo(g.nhan.ver) <= cnSo(VER_GOC)) { kq.textContent = 'Chưa có bản mới hơn ' + VER_GOC + '.'; return; } kq.textContent = 'Đang cài ' + g.nhan.ver + '…'; await cai(g); setTimeout(() => location.reload(), 600); } catch (e) { kq.textContent = String(e.message || e); } }),
nut('Đóng', () => { hop.style.display = 'none'; }), kq);
b.onclick = () => { hop.style.display = hop.style.display === 'none' ? 'block' : 'none'; };
(document.body || document.documentElement).append(hop, b);
} catch (e) { /* tới đây thì đành chịu */ }
}
window.__HTT_CN = { ver: VER_GOC, url: cnUrl, so: cnSo, kiem, tai, cai, ve, banCu, co: (o) => (o === undefined ? ls.get('capnhat', null) : ls.set('capnhat', o)), loi: () => LOI.filter((x) => x.v === VER_GOC), loiCu: () => LOI.filter((x) => x.v !== VER_GOC).length, xoaLoi: () => { LOI.length = 0; ls.set('loi', []); }, baoLoi: baoLoiText, chep, ghiLoi };
donDep();
const co = ls.get('capnhat', null);
const moiCai = !!(co && co.toi === VER_GOC && co.ok === false);
if (moiCai) { co.lan = (co.lan || 0) + 1; ls.set('capnhat', co); }
if (moiCai && co.lan > 2) { ve('bản ' + VER_GOC + ' khởi động không xong').then(() => setTimeout(() => location.reload(), 300), () => cuuHo('khởi động không xong')); return; }
const xongKhoiDong = () => { if (!moiCai) return; setTimeout(() => { const c = ls.get('capnhat', null); if (c && c.toi === VER_GOC && c.ok === false) { donTheoNhan(c.don); ls.set('capnhat', Object.assign(c, { ok: true, xong: Date.now() })); } }, 15000); };
window.addEventListener('error', (ev) => { try { const s = String(ev && (ev.error && ev.error.stack || ev.message) || ''); if (/HTT|Hỗ Trợ|ho_tro|htt-/i.test(s)) ghiLoi('trang', ev.error || ev.message); } catch (e) { /* bỏ qua */ } });
// ---- Thêm: Cửu Chuyển Huyền Công, Cửu Chuyển Tâm Pháp (Bất diệt), Khai Thiên Kiếm (Thiên phẩm); 100 linh thạch mỗi tháng ----
// Vật khai ở content/items/cong_phap.yaml. Mỗi kiếp bỏ vào túi một lần; phàm nhân đặt lên kinh mạch được.
// Nút "Cập nhật" của mod chỉ ghi lại main.js + mod.yaml (mất content/), cập nhật thì phải thêm lại.
const CP_KIEM = 'item.ho_tro_tan_thu_hd_khai_thien_kiem';
// Bản quà: tăng khi cần cấp lại cho kiếp đã nhận. 2: cấp lại món không còn trong túi / kinh mạch / bản mệnh (bản 1 có kiếp mất quà);
// 3: coi như đã lĩnh ngộ, thuần thục Đại thành (món mới lĩnh ngộ chỉ được 50% uy / bị động)
const CP_BAN = 3;
const CP_QUA = ['item.ho_tro_tan_thu_hd_cuu_chuyen_huyen_cong', 'item.ho_tro_tan_thu_hd_cuu_chuyen_tam_phap', CP_KIEM];
function cpBoot(tt, mod) {
tt.assets.set('item', CP_KIEM, '/img/vat/phap_khi/thua_anh_kiem.webp'); // icon gốc của game, không chép ảnh vào gói
try { cpHinh(tt); } catch (e) { ghiLoi('hình công pháp', e); }
mod.addAction('tang_cong_phap', (ctx, _args, h) => {
const cu = h.data() ?? {};
if ((cu.congPhap ?? 0) >= CP_BAN) return 'khong_tick';
const nv = ctx.run.nhanVat;
const vat = (ctx.content ?? tt.content).items;
// Đang ở túi, trên kinh mạch hay đã luyện bản mệnh thì không đưa thêm (món theo kiếp mang sang kiếp sau)
const co = (id) => !!nv.tuiDo[id] || nv.kinhMach?.manh?.some((m) => m.item === id) || nv.natal?.item === id;
// Nhận món phẩm cao lúc phàm nhân bị game ghi "lộ của"; quà của mod thì không tính
const loCua = ctx.run.namLoCua;
for (const id of CP_QUA) if (vat.has(id) && !co(id)) tt.core['character/tui_do'].nhanVaoTui(ctx, id, 1, 'mod');
// Coi như đã lĩnh ngộ (đặt lên kinh mạch không tốn thời gian), không có bản ghi thuần thục = Đại thành (100%)
const km = nv.kinhMach;
for (const id of CP_QUA) {
if (!vat.has(id)) continue;
if (Array.isArray(km.daLinhNgo) && !km.daLinhNgo.includes(id)) km.daLinhNgo.push(id);
if (km.mastery) delete km.mastery[id];
}
if (loCua === undefined) delete ctx.run.namLoCua; else ctx.run.namLoCua = loCua;
h.setData({ ...cu, congPhap: CP_BAN });
return 'khong_tick';
});
// Linh thạch mỗi tháng: run.nam là năm thực (có lẻ), tháng thứ = floor(nam × 12). Lần đầu chỉ đặt mốc, không trả bù
// các tháng đã qua của kiếp đang chơi dở; sau đó qua bao nhiêu tháng (bế quan, đi xa…) trả đủ bấy nhiêu.
mod.addAction('linh_thach_thang', (ctx, _args, h) => {
const cu = h.data() ?? {};
const nay = cpThang(ctx.run);
if (typeof cu.ltMoc !== 'number' || cu.ltMoc > nay) { h.setData({ ...cu, ltMoc: nay }); return 'khong_tick'; }
const n = nay - cu.ltMoc;
if (n > 0) {
const nv = ctx.run.nhanVat;
nv.linhThach = (nv.linhThach ?? 0) + n * CP_LT_THANG;
h.setData({ ...cu, ltMoc: nay });
}
return 'khong_tick';
});
}
const CP_LT_THANG = 100;
const cpThang = (run) => Math.floor((Number(run?.nam) || 0) * 12 + 1e-6);
function cpLinhThach(tt) {
let hen = false;
const xem = () => {
const r = tt.state().run;
if (hen || !r || r.ketThuc) return;
const moc = r.modData?.[VA_ID]?.ltMoc;
if (typeof moc === 'number' && moc === cpThang(r)) return; // chưa sang tháng
hen = true;
setTimeout(() => {
try { tt.game.modAction(VA_ID, 'linh_thach_thang'); } catch (e) { ghiLoi('linh thạch tháng', e); }
// game đang bận (act bỏ qua) hay báo lỗi thì mốc chưa tới tháng này: nghỉ 2 giây rồi mới thử lại, không gọi dồn
const r2 = tt.state().run;
if (r2 && !r2.ketThuc && r2.modData?.[VA_ID]?.ltMoc !== cpThang(r2)) { setTimeout(() => { hen = false; xem(); }, 2000); return; }
hen = false;
}, 0);
};
tt.subscribe(xem);
setTimeout(xem, 0);
}
// Hình hai công pháp: hình nền phẩm cao của game, giữ dấu chiêu / hệ ở góc ô. Game vẽ ô công pháp bằng hai lần hỏi ảnh mod:
// trước theo id món (có ảnh thì bỏ dấu góc), sau theo hình nền "nen.*" bốc theo id. Bọc hàm hỏi ảnh (modArt, game mở cho vá
// qua __tuTienPatch): hỏi id món của ta thì nhớ lại và trả không, lần hỏi hình nền ngay sau thì trả hình đã chọn.
const CP_HINH = {
'item.ho_tro_tan_thu_hd_cuu_chuyen_huyen_cong': '/img/vat/cong_phap/nen.cot_gian.webp', // như Thanh Vân Vạn Kiếm Quyết
'item.ho_tro_tan_thu_hd_cuu_chuyen_tam_phap': '/img/vat/cong_phap/nen.ngoc_gian_tua.webp', // như Độ Kiếp Lôi Kinh
};
function cpHinh(tt) {
const va = globalThis.__tuTienPatch?.['hud/art/modArt'];
const goc = va?.[1]?.()?.[1];
const dat = va?.[2]?.[1];
if (typeof goc !== 'function' || typeof dat !== 'function') {
// Bản game đổi cách vá: đặt thẳng ảnh theo id (mất dấu chiêu ở góc ô nhưng vẫn đúng hình)
for (const [id, src] of Object.entries(CP_HINH)) tt.assets.set('item', id, src);
return;
}
let cho = null;
dat((loai, khoa) => {
if (loai === 'item' && typeof khoa === 'string') {
if (CP_HINH[khoa]) { cho = CP_HINH[khoa]; return undefined; }
if (cho && khoa.startsWith('nen.')) { const r = cho; cho = null; return r; }
cho = null;
}
return goc(loai, khoa);
});
}

// Cho phàm nhân đặt 3 món lên kinh mạch (và luyện bản mệnh). Game chặn khi cảnh giới < PHAM[phẩm].canhGioi và phạt phẩm 8
// ×0,6 ở cảnh giới thấp (HEAVEN_DEFYING_MULT); không có móc mod. Game đọc vat.pham_cap rồi mới đọc bảng phẩm, nên ghi nhớ
// vật vừa đọc có phải món của ta. Bọc getter đang có (mod Quà Tân Thủ dùng cùng cách) thay vì đè, và chạy sau khi mọi mod
// sẵn sàng (setTimeout) để mod khác không đè lại phần của ta.
function cpBoGioiHan(tt) {
const bang = tt.core['character/pham']?.PHAM;
if (!Array.isArray(bang)) { ghiLoi('gỡ giới hạn cảnh giới', 'bản game đổi bảng phẩm'); return; }
const ids = new Set(CP_QUA.filter((id) => tt.content.items.has(id)));
const phamTa = new Set([...ids].map((id) => tt.content.items.get(id).pham_cap));
let laTa = false;
const docCo = () => { const r = laTa; laTa = false; return r; };
const docCu = (o, k) => {
const d = Object.getOwnPropertyDescriptor(o, k);
if (d?.get) return { get: () => d.get.call(o), set: d.set ? (v) => d.set.call(o, v) : null };
let x = o[k];
return { get: () => x, set: (v) => { x = v; } };
};
for (const vat of tt.content.items.values()) {
const cu = docCu(vat, 'pham_cap');
if (!phamTa.has(cu.get())) continue;
const ta = ids.has(vat.id);
Object.defineProperty(vat, 'pham_cap', { configurable: true, enumerable: true, get: () => { const v = cu.get(); laTa = ta; return v; } });
}
for (const p of phamTa) {
const hang = bang[p - 1];
if (typeof hang?.canhGioi !== 'number') continue;
const cu = docCu(hang, 'canhGioi');
Object.defineProperty(hang, 'canhGioi', { configurable: true, enumerable: true, get: () => { const ta = docCo(); const v = cu.get(); return ta ? 0 : v; } });
}
const heSo = tt.core['balance/cultivation']?.HEAVEN_DEFYING_MULT;
if (Array.isArray(heSo)) heSo.forEach((_, i) => {
const cu = docCu(heSo, i);
Object.defineProperty(heSo, i, { configurable: true, enumerable: true, get: () => { const ta = docCo(); const v = cu.get(); return ta ? Math.max(1, v) : v; }, set: (v) => (cu.set ? cu.set(v) : undefined) });
});
// Giao diện có thể đã tính kinh mạch trước khi gỡ, còn dính hệ số 0,6
tt.core['character/kinh_mach'].meridianCache?.delete?.(tt.content);
}

// ---- Bộ Cửu Chuyển Khai Thiên (3 món tân thủ) và sức thêm của Khai Thiên Kiếm ----
// Game cấm món phẩm 8 (Nghịch Thiên / Bất diệt) vào bộ đồ khai trong content ("đã đứng riêng"), nên bộ này tự tính:
// đếm món đang nằm trên kinh mạch hoặc đã luyện bản mệnh, rồi cộng qua móc meridians (uy chiêu, bị động) và damage.
const BO_TEN = 'Cửu Chuyển Khai Thiên';
const KIEM_UY = 3; // Khai Thiên Kiếm: uy chiêu ×3 (Thiên phẩm bị khung validator giữ ở 1,15)
const BO2 = { khi_huyet: 0.3, ho_the: 0.05, chi_so: { can_cot: 5, than_phap: 5, than_thuc: 5 } }; // đủ 2 món
const BO3_UY = 1.5; // đủ 3 món: uy chiêu của cả bộ ×1,5
const BO3_NHAN = 0.7; // đủ 3 món: chỉ nhận 70% sát thương
const BO3_TOC = 0.5; // đủ 3 món: tốc độ tu luyện +0,5
const boDeo = (nv) => {
if (!nv?.kinhMach) return new Set();
const co = new Set(nv.kinhMach.manh.map((m) => m.item));
if (nv.natal?.item) co.add(nv.natal.item);
return new Set(CP_QUA.filter((id) => co.has(id)));
};
// Món của bộ đang dùng. Móc không được gọi tt.state(): trước ready game ném lỗi (tắt móc của mod), sau ready game dựng
// trạng thái bằng chính kết quả kinh mạch nên gọi trong móc meridians thành vòng lặp treo trang. Cập nhật qua subscribe.
let boHT = new Set();
function boBoot(tt, mod) {
mod.modify('meridians', ({ owner, value }) => {
const bodyHp = Math.max(0, value.bodyHp); // game bắt bodyHp ≥ 0, thể chất trừ khí huyết có thể làm hơi âm
if (owner !== 'player') return { ...value, bodyHp };
const n = boHT.size;
if (!n) return { ...value, bodyHp };
const chieu = value.chieu.map((c) => {
let uy = c.uy;
if (c.item === CP_KIEM) uy *= KIEM_UY;
if (n >= 3 && CP_QUA.includes(c.item)) uy *= BO3_UY;
return uy === c.uy ? c : { ...c, uy };
});
let biDong = value.biDong;
if (n >= 2) {
const cs = { ...(biDong.chi_so ?? {}) };
for (const [k, v] of Object.entries(BO2.chi_so)) cs[k] = (cs[k] ?? 0) + v;
biDong = { ...biDong, khi_huyet: (biDong.khi_huyet ?? 0) + BO2.khi_huyet, ho_the: (biDong.ho_the ?? 0) + BO2.ho_the, chi_so: cs };
}
if (n >= 3) biDong = { ...biDong, toc_do: (biDong.toc_do ?? 0) + BO3_TOC };
return { ...value, bodyHp, chieu, biDong };
});
mod.modify('damage', ({ attacker, target, value }) => {
if (target?.ma === 'ta' && attacker?.ma !== 'ta' && boHT.size >= 3) return value * BO3_NHAN;
return value;
});
mod.modify('itemTooltip', ({ item, value }) => {
if (!CP_QUA.includes(item)) return value;
const n = boHT.size;
const dau = (can) => (n >= can ? '✔ ' : '✖ ');
const dong = [];
if (item === CP_KIEM) dong.push(
`Kiếm ý Khai Thiên: uy chiêu ×${KIEM_UY}`,
`Phá giáp: bỏ qua ${Math.round(KT_PHA_GIAP * 100)}% hộ thể của địch`,
`Hấp huyết toàn đội: ngươi và mọi đồng minh còn đứng đều hồi ${Math.round(KT_HAP_HUYET * 100)}% sát thương gây ra; phần vượt khí huyết tối đa thành Huyết giáp`,
'Huyết giáp: giáp ảo trừ trước khí huyết khi bị đánh, giữ tới hết trận, tối đa bằng trần hộ thuẫn của game',
'Đánh lan: mọi đòn trúng địch, kể cả đánh thường, lan ra mọi kẻ địch còn lại với cùng lượng sát thương',
);
dong.push(
`Bộ ${BO_TEN} (${n}/3 đang dùng): Cửu Chuyển Huyền Công, Cửu Chuyển Tâm Pháp, Khai Thiên Kiếm`,
`${dau(2)}2 món: khí huyết +${Math.round(BO2.khi_huyet * 100)}%, hộ thể +${Math.round(BO2.ho_the * 100)}%, căn cốt / thân pháp / thần thức +${BO2.chi_so.can_cot}`,
`${dau(3)}3 món: uy chiêu cả bộ ×${BO3_UY.toLocaleString('vi-VN')}, sát thương nhận vào −${Math.round((1 - BO3_NHAN) * 100)}%, tốc độ tu luyện +${BO3_TOC.toLocaleString('vi-VN')}`,
);
return [...value, ...dong];
});
}

function boReady(tt) {
let khoa = null;
const capNhat = () => {
const deo = boDeo(tt.state().run?.nhanVat);
const k = [...deo].sort().join('|');
if (k === khoa) return;
khoa = k;
boHT = deo;
// Kết quả kinh mạch được nhớ lại: số món đổi thì xóa để game tính lại với phần bộ mới
try { tt.core['character/kinh_mach'].meridianCache?.delete?.(tt.content); } catch (e) { /* bỏ qua */ }
};
tt.subscribe(capNhat);
capNhat();
window.__HTT_BO = () => [...boHT]; // xem món bộ đang tính khi dò lỗi
}

// ---- Khai Thiên Kiếm: phá giáp, hấp huyết toàn đội (Huyết giáp), đánh lan ----
// Cùng cách làm với Khởi Nguyên Kiếm của mod Quà Tân Thủ. Tính khi kiếm nằm trên kinh mạch hoặc đã luyện bản mệnh (boHT).
const KT_PHA_GIAP = 0.5; // bỏ qua 50% hộ thể của địch
const KT_HAP_HUYET = 1; // hồi 100% sát thương gây ra (cả phần đánh lan)
let ktTrangThai = null; // tt.state, gán ở ready (gọi sớm hơn game ném lỗi)
let ktLopTran = null; // tt.core['combat/combat_status']
const ktDeo = () => boHT.has(CP_KIEM);
// Game nhân sát thương với (1 − hộ thể hiệu dụng); bỏ qua KT_PHA_GIAP phần hộ thể thì nhân thêm (1 − g × (1 − KT_PHA_GIAP)) / (1 − g)
function ktPhaGiap(ma) {
let don = null;
try { don = ktTrangThai?.().run?.tran?.dich?.find((d) => d.ma === ma); } catch (e) { return 1; }
if (!don || !ktLopTran) return 1;
const g = ktLopTran.effectiveGuard(don);
if (!(g > 0) || g >= 0.999) return 1;
return (1 - g * (1 - KT_PHA_GIAP)) / (1 - g);
}
function ktBoot(tt, mod) {
mod.modify('damage', ({ attacker, target, value }) => {
if (attacker?.ma === 'ta' && target?.ma !== 'ta' && ktDeo()) return value * ktPhaGiap(target.ma);
return value;
});
// Đánh lan + hấp huyết: game không có móc đổi phạm vi đòn, đánh thường dựng mới mỗi lần. Nghe afterSkill (mỗi đòn của ta
// trong trận đánh tay), rồi hành động này trừ cùng lượng khí huyết lên mọi địch còn đứng mà đòn chưa trúng; kiemTraKetThuc
// của game xử lý địch gục và thắng trận. Tốc chiến không phát afterSkill nên không lan.
mod.addAction('khai_thien_lan', (ctx, args) => {
const tran = ctx.run.tran;
const nv = ctx.run.nhanVat;
const deo = nv.natal?.item === CP_KIEM || nv.kinhMach.manh.some((m) => m.item === CP_KIEM);
if (!tran || tran.ketThuc || tran.pvp || !deo) return 'khong_tick';
const T = tt.core['combat/tran'];
for (const don of Array.isArray(args?.ds) ? args.ds : []) {
if (tran.ketThuc) break;
const dmg = Math.round(Number(don.dmg));
if (!(dmg > 0)) continue;
let tong = Math.max(0, Math.round(Number(don.tong) || 0));
const bi = tran.dich.filter((d) => d.khiHuyet > 0 && !d.nga && !don.trung.includes(d.ma));
for (const d of bi) { const mat = Math.min(d.khiHuyet, dmg); d.khiHuyet -= mat; tong += mat; }
if (bi.length) T.ghi(tran, `Kiếm khí Khai Thiên lan ra: ${bi.map((d) => d.ten).join(', ')} mất ${dmg} khí huyết.`);
// Hấp huyết toàn đội: mỗi thành viên phe ta còn đứng hồi KT_HAP_HUYET × tổng sát thương của đòn; phần vượt khí huyết
// tối đa thành Huyết giáp (hộ thuẫn của game, trừ trước khí huyết), giữ tới hết trận, trần theo SHIELD_CAP_RATIO
const hut = Math.round(tong * KT_HAP_HUYET);
const ghiDoi = [];
if (hut > 0) {
for (const u of [tran.ta, ...(tran.dongMinh ?? [])].filter((x) => x && x.khiHuyet > 0 && !x.nga)) {
const toiDa = u.khiHuyetToiDa ?? u.khiHuyet;
const hoi = Math.min(hut, Math.max(0, toiDa - u.khiHuyet));
u.khiHuyet += hoi;
const phu = u === tran.ta ? (u.thuanPhu ?? 0) : 0;
const tranThuan = Math.max(0, Math.round(toiDa * tt.core['balance/combat'].SHIELD_CAP_RATIO) - phu);
const giap = Math.min(hut - hoi, Math.max(0, tranThuan - (u.hoThuan ?? 0)));
if (giap > 0) { u.hoThuan = (u.hoThuan ?? 0) + giap; u.shieldTurns = Math.max(u.shieldTurns ?? 0, 9999); }
if (hoi > 0 || giap > 0) ghiDoi.push(`${u === tran.ta ? 'ngươi' : u.ten} ${[hoi > 0 && `hồi ${hoi}`, giap > 0 && `Huyết giáp +${giap}`].filter(Boolean).join(', ')}`);
}
}
if (ghiDoi.length) T.ghi(tran, `Khai Thiên Kiếm hấp huyết toàn đội: ${ghiDoi.join('; ')}.`);
if (bi.length) T.kiemTraKetThuc(tran);
}
return 'khong_tick';
});
}
function ktReady(tt) {
ktTrangThai = tt.state;
ktLopTran = tt.core['combat/combat_status'];
const hang = [];
let hen = false;
tt.on('afterSkill', (e) => {
if (e.attacker?.ma !== 'ta' || !ktDeo()) return;
const trung = (e.targets ?? []).filter((t) => t.ma !== 'ta' && Math.abs(t.damage ?? 0) > 0);
if (!trung.length) return;
const ds = trung.map((t) => Math.abs(t.damage));
hang.push({ dmg: Math.max(...ds), tong: ds.reduce((a, b) => a + b, 0), trung: e.targets.map((t) => t.ma) });
if (hen) return;
hen = true;
setTimeout(() => {
hen = false;
const ds2 = hang.splice(0);
try { tt.game.modAction(VA_ID, 'khai_thien_lan', { ds: ds2 }); } catch (err) { ghiLoi('Khai Thiên Kiếm đánh lan', err); }
}, 0);
});
}

// ---- Đột phá Hoàn Mỹ + tỉ lệ đột phá 100% (gộp từ mod Đột Phá Hoàn Mỹ 1.1.0, sửa cho game 0.3.2 bản index-DSH2Rd1x) ----
// Đột phá thành công ở mọi cảnh giới có phẩm chất (Trúc Cơ, Kết Đan, Nguyên Anh, Hóa Thần, cả cảnh giới mod nối thêm vào
// GRADE_REALMS) đều thành Hoàn Mỹ. Game quay phẩm trong lõi, không có móc: đổi dòng nhật ký bằng móc breakthroughSummary,
// rồi sau sự kiện breakthrough chạy hành động nâng phẩm. Bản game mới giữ màn đột phá / bế quan mở (run.active) sau khi
// xong nên không chờ màn đóng như bản cũ: nâng ngay, game bận thì 2 giây sau thử lại tới khi phẩm đúng Hoàn Mỹ.
const HM_REALMS = (tt) => tt.core['balance/breakthrough']?.GRADE_REALMS ?? tt.core['progress/grade']?.GRADE_REALMS ?? [];
function hmBoot(tt, mod) {
const dp = () => tt.core['progress/dot_pha'];
const soKimDan = () => tt.core['balance/breakthrough'].SO_KIM_DAN.hoan_my;
// Tên phẩm Hoàn Mỹ của cảnh giới cg, cùng công thức tenPhamChat của game (tham số thứ ba là phẩm)
const tenHoanMy = (nv, cg) => {
const gia = { ...nv, kimDan: soKimDan()[0] };
if (cg === 4) gia.diTuong = tt.core['progress/intent'].pickDiTuong(nv);
return dp().tenPhamChat(gia, cg, 'hoan_my');
};
// Tỉ lệ đột phá 100% mọi cảnh giới (móc trả số trong [0, 1]). Chỗ game chặn hẳn (đã tới cảnh giới cuối, vô linh căn chưa
// thông công pháp) thì game trả 0 trước móc, vẫn giữ.
mod.modify('breakthroughChance', () => 1);
mod.modify('breakthroughSummary', ({ realmTo, grade, value }) => {
if (!grade || grade === 'hoan_my' || !HM_REALMS(tt).includes(realmTo)) return value;
const nv = tt.state().run?.nhanVat;
if (!nv) return value;
let ten;
try { ten = tenHoanMy(nv, realmTo); } catch (e) { return value; }
const thuong = ten.charAt(0).toLowerCase() + ten.slice(1);
// "Đột phá thành công! Bước vào <cảnh giới>, <phẩm>. Thọ nguyên …": chỉ thay phần <phẩm>
return value.map((dong) => dong.replace(/^(Đột phá thành công! Bước vào [^,.]+), .+?(\. Thọ nguyên)/, `$1, ${thuong}$2`));
});
mod.addAction('nang_pham', (ctx, args) => {
const nv = ctx.run.nhanVat;
const cg = nv.canhGioi;
const from = nv.phamChat?.[cg];
if (cg !== args?.realm || !HM_REALMS(tt).includes(cg) || !from || from === 'hoan_my') return 'khong_tick';
const rng = ctx.rngFor(`${VA_ID}:hoan_my:${cg}`);
const truoc = dp().tenPhamChat(nv, cg);
// Như changeGrade của game (kim đan, dị tượng, khai thông thêm kinh mạch) nhưng không ghi câu "ôn dưỡng / trùng kết"
nv.phamChat[cg] = 'hoan_my';
if (cg === 3) nv.kimDan = rng.int(...soKimDan());
if (cg === 4) nv.diTuong = tt.core['progress/intent'].pickDiTuong(nv);
tt.core['character/kinh_mach'].topUpRegion(nv, ctx.content, cg, from, 'hoan_my', rng);
tt.core['kernel/context'].log(ctx, `Thiên đạo ưu ái: ${truoc} hóa thành ${dp().tenPhamChat(nv, cg)}.`);
return 'khong_tick';
});
}
function hmReady(tt) {
let cho = null; // cảnh giới vừa đột phá còn chờ nâng phẩm
let hen = false;
const xong = () => {
const nv = tt.state().run?.nhanVat;
return !nv || tt.state().run.ketThuc || nv.canhGioi !== cho || !nv.phamChat?.[cho] || nv.phamChat[cho] === 'hoan_my';
};
const thu = () => {
if (cho === null || hen) return;
if (xong()) { cho = null; return; }
hen = true;
setTimeout(() => {
hen = false;
if (cho === null) return;
try { tt.game.modAction(VA_ID, 'nang_pham', { realm: cho }); } catch (e) { ghiLoi('đột phá hoàn mỹ', e); }
if (xong()) { cho = null; return; }
hen = true; // game đang bận: thử lại sau, không gọi dồn
setTimeout(() => { hen = false; thu(); }, 2000);
}, 0);
};
tt.on('breakthrough', (e) => {
if (!e?.success || !e.grade || e.grade === 'hoan_my') return;
cho = e.realm;
thu();
});
}

function cpReady(tt) {
setTimeout(() => { try { cpBoGioiHan(tt); } catch (e) { ghiLoi('gỡ giới hạn cảnh giới', e); } }, 0);
const daTang = () => (tt.state().run?.modData?.[VA_ID]?.congPhap ?? 0) >= CP_BAN;
// game.act bỏ qua im lặng khi game đang bận một bước (stepping, vd. lúc vừa vào kiếp), lỗi thì ghi vào state chứ không ném:
// không tin một lần gọi, mỗi lần trạng thái đổi mà chưa nhận thì gọi lại
let hen = false;
const tang = () => {
const r = tt.state().run;
if (hen || !r || r.ketThuc || daTang()) return;
hen = true;
setTimeout(() => {
hen = false;
const r2 = tt.state().run;
if (!r2 || r2.ketThuc || daTang()) return;
try { tt.game.modAction(VA_ID, 'tang_cong_phap'); } catch (e) { ghiLoi('tặng công pháp', e); return; }
if (!daTang()) { hen = true; setTimeout(() => { hen = false; tang(); }, 2000); return; } // game đang bận: thử lại sau, không gọi dồn
const thieu = CP_QUA.filter((id) => !tt.content.items.has(id));
if (thieu.length) ghiLoi('tặng công pháp', 'game không nhận ' + thieu.join(', ')); // validator bỏ món, xem nhật ký mod
const ten = CP_QUA.filter((id) => tt.content.items.has(id)).map((id) => tt.content.items.get(id).ten);
if (ten.length) tt.ui.toast('Hỗ Trợ Tân Thủ: đã bỏ vào túi ' + ten.join(', '));
}, 0);
};
tt.subscribe(tang);
tt.on('runStart', tang);
tang(); // kiếp đang chơi dở
}
(window.tuTienMods || (window.tuTienMods = [])).push({
id: VA_ID, name: 'Hỗ Trợ Tân Thủ', version: VER_GOC, apiVersion: 1,
boot(tt, mod) {
try { cpBoot(tt, mod); } catch (e) { ghiLoi('công pháp (boot)', e); }
try { hmBoot(tt, mod); } catch (e) { ghiLoi('đột phá hoàn mỹ (boot)', e); }
try { boBoot(tt, mod); } catch (e) { ghiLoi('bộ Cửu Chuyển (boot)', e); }
try { ktBoot(tt, mod); } catch (e) { ghiLoi('Khai Thiên Kiếm (boot)', e); }
},
ready(tt, mod) {
try { cpReady(tt); } catch (e) { ghiLoi('công pháp (ready)', e); }
try { hmReady(tt); } catch (e) { ghiLoi('đột phá hoàn mỹ (ready)', e); }
try { boReady(tt); } catch (e) { ghiLoi('bộ Cửu Chuyển (ready)', e); }
try { ktReady(tt); } catch (e) { ghiLoi('Khai Thiên Kiếm (ready)', e); }
try { cpLinhThach(tt); } catch (e) { ghiLoi('linh thạch tháng (ready)', e); }
let r;
try { const m = HTT_CORE({ goc: VER_GOC }); r = m.ready(tt, mod); xongKhoiDong(); }
catch (e) {
ghiLoi('khởi động', e);
if (moiCai) { ve('bản ' + VER_GOC + ' lỗi khi khởi động').then(() => setTimeout(() => location.reload(), 300), () => cuuHo(e && e.message || e)); return; }
cuuHo(e && e.message || e);
}
return r;
},
});
})();
