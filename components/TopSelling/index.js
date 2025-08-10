import { useRouter } from 'next/router';
import { useState } from 'react';
import { Scroll } from '../../common/utils';
import styles from '../../pages/lp2/lp2.module.css'
const Tests = [
  {
    name: 'Smart Plus Full Body Checkup',
    testParam: 83,
    mrp: 2499,
    offerprice: 999,
    slug: 'smart-plus-full-body-checkup',
  },
  {
    name: 'Advance Full Body Checkup',
    testParam: 88,
    mrp: 4299,
    offerprice: 1349,
    slug: 'advance-full-body-checkup',
  },
  {
    name: 'Advance Plus Full Body Checkup',
    testParam: 92,
    mrp: 5999,
    offerprice: 1999,
    slug: 'advance-plus-full-body-checkup',
  },
  {
    name: 'Liver Function Test (LFT)',
    testParam: 1,
    mrp: 800,
    offerprice: 400,
    slug: 'liver-function-test',
  },
  {
    name: 'Healthy Heart Package',
    testParam: 56,
    mrp: 2499,
    offerprice: 1099,
    slug: 'healthy-heart-package',
  },
  {
    name: 'Kidney Function Test (KFT)',
    testParam: 10,
    mrp: 1560,
    offerprice: 399,
    slug: 'kidney-function-test',
  },
]
const TopSelling = ({ title, footerTel, focus }) => {
  const router = useRouter()
  const [reset, setreset] = useState(false);
  const redirect = (param) => {
    if (location.pathname.includes('/lp2/')) {
      setreset(true)
      focus?.current?.focus()
    } else if (location.pathname.includes('/lp6/')) {
      setreset(true)
      focus?.current?.focus()
    } else if (location.pathname.includes('/lp3/')) {
      setreset(true)
      router.push({
        pathname: `/lp3/${param}`,
      })
    } else if (location.pathname.includes('/lp2-taboola/')) {
      setreset(true)
      router.push({
        pathname: `/lp2-taboola/${param}`,
      })
    }
    Scroll()
  }
  return (
    <div className={styles.topSelling_product}>
      <div className={styles.content_div}>
        <h2 className={styles.allHeadings}>{title}</h2>
        <div className={styles.selling_cards}>
          {Tests.map((values, index) => {
            return (
              <div className={styles.topCards} key={index}>
                <h4 className={styles.topCardsh4}>{values.name}</h4>
                <div className={styles.cardContentSelling}>
                  <p className={styles.parameters}>
                    {' '}
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      version="1.2"
                      baseProfile="tiny"
                      viewBox="0 0 24 24"
                      height="1em"
                      width="1em"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M16.972 6.251c-.967-.538-2.185-.188-2.72.777l-3.713 6.682-2.125-2.125c-.781-.781-2.047-.781-2.828 0-.781.781-.781 2.047 0 2.828l4 4c.378.379.888.587 1.414.587l.277-.02c.621-.087 1.166-.46 1.471-1.009l5-9c.537-.966.189-2.183-.776-2.72z"></path>
                    </svg>
                    Total no.of {values.testParam > 1 ? 'Tests' : 'Test'} -{' '}
                    {values.testParam}
                  </p>
                  <span
                    className={styles.spanMrp}
                    style={{ textDecoration: 'line-through' }}
                  >
                    MRP: ₹{values.mrp}
                  </span>
                  <div className={styles.price}>
                    <span className={styles.spanPrice}>
                      Starts from{' '}
                      <span style={{ color: 'rgb(49, 204, 176)' }}>
                        ₹{values.offerprice}
                      </span>
                    </span>
                  </div>
                  <button
                    className={styles.topCardsButon}
                    onClick={() => redirect(values.slug)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
export default TopSelling
