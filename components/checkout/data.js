export const inputFieds = [
  {
    id: 2,
    label: {
      name: "house_number",
      value: "HOUSE NO./FLAT NO.*",
    },
  },
  {
    id: 3,
    label: {
      name: "address_line2",
      value: "APARTMENT/BUILDING NAME/COLONY*",
    },
  },
  {
    id: 4,
    label: {
      name: "city",
      value: "City",
      citySelect: true,
    },
  },
  {
    id: 5,
    label: {
      name: "areapincode",
      value: "PINCODE",
    },
  },
];

export const toogleDivs = [
  {
    title: "Address",
    desc: "Your sample will be collected as per details",
  },
  {
    title: "Slot",
    desc: "Choose the slot of your preference",
  },
  {
    title: "Offers",
    desc: "Get the most out of our offers",
  },
  {
    title: "Payment",
    desc: "Select Payment options",
  },
];

export const offersData = [
  {
    type: "coupn",
    extras: {
      btn: "Select",
      text: ["Select Coupon Code"],
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/6ce1233f-b411-494f-830f-4aa2118d1000.png",
    },
    clickEventOnly: true,
  },
  // {
  //   type: "referral",
  //   extras: {
  //     btn: "btn1",
  //     text: ["Referral Points", "Available Referral Points"],
  //     img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/5ab0c96f-7e69-4da4-a18a-f2e7282264fb.png",
  //   },
  //   clickEventOnly: true,
  // },

  // {
  //   type: "redcash",
  //   extras: {
  //     btn: "btn",
  //     text: ["Pay Via Redcash", "Available Redcash Balance "],
  //     img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/28c5b889-f388-4190-bfe1-93735d84475f.png",
  //   },
  //   clickEventOnly: true,
  // },
  {
    type: "giftCard",
    extras: {
      btn: "Apply",
      text: ["Pay Via Giftcard", "Enter Giftcard code"],
      img: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/1db97012-b519-4e68-9179-d425bc6827b0.png",
    },
    clickEventOnly: false,
  },
];
