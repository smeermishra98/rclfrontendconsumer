import Offers from '../../components/Offers/index';
import {PrefixApiBeta } from "../../src/slice/PrefixApi";
import * as cookie from 'cookie';

function Index({ offer_coupons,offer_banners }){
    return(
        <>
        <Offers offer_coupons={offer_coupons} offer_banners={offer_banners} />
        </>
    )
}

export async function getServerSideProps(context) {

  const parsedCookies = cookie.parse(context?.req?.headers?.cookie ?? "");
  const cityCookie = parsedCookies?.city || "Delhi";

    const options = {
      headers: {
        Authorization: `bearer ${process.env.CMS_TOKEN_BC}`,
        "Content-Type": "application/json",
      },
    };
  
    const [offer_bannersData, offer_couponsData] = await Promise.all([
      fetch(`${process.env.CMS_URL}/api/offer-page-banners/?populate=%2A`, options).then((res) => res.json()),
      fetch(`${process.env.CMS_URL}/api/offer-page-coupons/?populate=%2A`, options).then((res) => res.json())
  
    ]);
  
  
    const offer_coupons = offer_couponsData?.data?.map((coupon) => {
      return {
        code: coupon?.attributes?.code ?? "",
        name: coupon?.attributes?.name ?? "",
        package_name: coupon?.attributes?.package_name ?? "",
        package_code: coupon?.attributes?.package_code ?? "",
        order: coupon?.attributes?.order ?? "",
        login_order: coupon?.attributes?.login_order ?? "",
        city: coupon?.attributes?.city ?? "",
        discount: coupon?.attributes?.discount ?? "",
        discount_type: coupon?.attributes?.discount_type ?? "",
        times_used: coupon?.attributes?.times_used ?? "",
        tnc: coupon?.attributes?.tnc ?? "",
        upper_limit: coupon?.attributes?.upper_limit ?? "",
        valid_till: coupon?.attributes?.valid_till ?? "",
        minimum_price: coupon?.attributes?.minimum_price ?? "",
      }
    });
  
    const offer_banners = offer_bannersData?.data?.map((imgObj) => {
      return {
        link: imgObj?.attributes?.link ?? "",
        link_type: imgObj?.attributes?.link_type ?? "",
        type: imgObj?.attributes?.type ?? "",
        valid_till: imgObj?.attributes?.valid_till ?? "",
        name: imgObj?.attributes?.name ?? "",
        city: imgObj?.attributes?.city ?? "",
        order: imgObj?.attributes?.order ?? "",
        login_order: imgObj?.attributes?.login_order ?? "",
        background_color: imgObj?.attributes?.background_color ?? "",
        web: imgObj?.attributes?.web?.data?.attributes?.url ?? "",
        mweb_link: imgObj?.attributes?.mweb_link ?? "",
        mweb_link_type: imgObj?.attributes?.mweb_link_type ?? "",
        mobile_web:
          imgObj?.attributes?.mobile_web?.data?.attributes?.url || "",
        web_image_size: {
          width: imgObj?.attributes?.web?.data?.attributes?.width,
          height: imgObj?.attributes?.web?.data?.attributes?.height,
        },
        mobile_web_image_size: {
          width:
            imgObj?.attributes?.mobile_web?.data?.attributes?.width,
          height:
            imgObj?.attributes?.mobile_web?.data?.attributes?.height,
        },
      }
    });

  //Coupon packages data
  const codes = offer_coupons?.map((coupon) => coupon?.package_code);
  const fetchCouponPackagesDetails = async () => {
    let resp = await fetch(`${PrefixApiBeta}core/packages/data?codes=${codes.toString()}&city=${cityCookie}`)
    resp = await resp.json();
    let updatedCoupons = [];

    offer_coupons.forEach((coupon) => {
      let codeMatch = false;
      for (let index = 0; index < resp?.results?.length; index++) {
        const pack = resp.results[index];
        if (pack?.code === coupon?.package_code) {
          updatedCoupons.push({ ...coupon, package: pack })
          codeMatch = true;
          break;
        }
      }

      if (!codeMatch) {
        updatedCoupons.push({ ...coupon, package: null });
      }
    });

    return updatedCoupons;
  }

  const finalOfferCoupons = await fetchCouponPackagesDetails();
  
    return {
      props: {
        offer_coupons: finalOfferCoupons,
        offer_banners: offer_banners
      }
    };
  }

export default Index;