// 引入mockjs
import Mock from 'mockjs'
// 轮播图
const getdata = () => {
    return [
        {
            id: 1,
            url: "home1.jpg"
        },
        {
            id: 2,
            url: "home2.jpg"
        },
        {
            id: 3,
            url: "home3.jpg"
        },
        {
            id: 4,
            url: "home4.jpg"
        },
    ]
}
Mock.mock('/mock/get', getdata)
// 发展历程
const getHistory = () => {
    return [
        {
            id: 1,
            url: "home1.jpg",
            years: "2018年",
            introduce: "公司成立"
        },
        {
            id: 2,
            url: "home2.jpg",
            years: "2020年",
            introduce: "公司进入正轨"
        },
        {
            id: 3,
            url: "home3.jpg",
            years: "2022年",
            introduce: "公司快速发展"
        },
        {
            id: 4,
            url: "home4.jpg",
            years: "2024年",
            introduce: "成立200家分公司"
        }
    ]
}
Mock.mock('/mock/getHistory', getHistory)
// 广告设计
const getFurniture = () => {
    return [
        {
            id: 1,
            url: "furniture1.jpg",
            years: "广告项目1",
            introduce: "广告项目的内容简介"
        },
        {
            id: 2,
            url: "furniture2.jpg",
            years: "广告项目2",
            introduce: "广告项目的内容简介"
        },
        {
            id: 3,
            url: "furniture3.jpg",
            years: "广告项目3",
            introduce: "广告项目的内容简介"
        },
        {
            id: 4,
            url: "furniture4.jpg",
            years: "广告项目4",
            introduce: "广告项目的内容简介"
        },
        {
            id: 5,
            url: "furniture5.jpg",
            years: "广告项目5",
            introduce: "广告项目的内容简介"
        },
        {
            id: 6,
            url: "furniture6.jpg",
            years: "广告项目6",
            introduce: "广告项目的内容简介"
        }
    ]
}
Mock.mock('/mock/getFurniture', getFurniture)
// 产品研发
const getTravel = () => {
    return [
        {
            id: 1,
            url: "travel1.jpg",
            years: "产品项目1",
            introduce: "产品项目的内容简介"
        },
        {
            id: 2,
            url: "travel2.jpg",
            years: "产品项目2",
            introduce: "产品项目的内容简介"
        },
        {
            id: 3,
            url: "travel3.jpg",
            years: "产品项目3",
            introduce: "产品项目的内容简介"
        },
        {
            id: 4,
            url: "travel4.jpg",
            years: "产品项目4",
            introduce: "产品项目的内容简介"
        },
        {
            id: 5,
            url: "travel5.jpg",
            years: "产品项目5",
            introduce: "产品项目的内容简介"
        },
        {
            id: 6,
            url: "travel6.jpg",
            years: "产品项目6",
            introduce: "产品项目的内容简介"
        },
        {
            id: 7,
            url: "travel7.jpg",
            years: "产品项目7",
            introduce: "产品项目的内容简介"
        },
        {
            id: 8,
            url: "travel8.jpg",
            years: "产品项目8",
            introduce: "产品项目的内容简介"
        }
        
    ]
}
Mock.mock('/mock/getTravel', getTravel)
// 新闻图片
const getNews = () => {
    return [
        {
            id: 1,
            url: "news2.jpg",
            years: "8月1日新闻",
            introduce: "新闻的主要内容"
        },
        {
            id: 2,
            url: "news3.jpg",
            years: "8月2日新闻",
            introduce: "新闻的主要内容"
        },
        {
            id: 3,
            url: "news4.jpg",
            years: "8月3日新闻",
            introduce: "新闻的主要内容"
        }
        
    ]
}
Mock.mock('/mock/getNews', getNews)
// 新闻列表信息
const getNewsList = () => {
    return [
        {
            id: 1,
            title: "“热门新闻1”",
            author: "记者1",
            content: "新闻的详细内容。",
            time: "2024年8月1日"
        },
        {
            id: 2,
             title: "“热门新闻2”",
            author: "记者2",
            content: "新闻的详细内容。",
            time: "2024年8月2日"
        },
        {
            id: 3,
             title: "“热门新闻3”",
            author: "记者3",
            content: "新闻的详细内容。",
            time: "2024年8月3日"
        },
        {
            id: 4,
            title: "“热门新闻4”",
            author: "记者4",
            content: "新闻的详细内容。",
            time: "2024年8月4日"
        },
        {
            id: 5,
            title: "“热门新闻5”",
            author: "记者5",
            content: "新闻的详细内容。",
            time: "2024年8月5日"
        },
        {
            id: 6,
            title: "“热门新闻6”",
            author: "记者6",
            content: "新闻的详细内容。",
            time: "2024年8月6日"
        }
    ]
}
Mock.mock('/mock/getNewsList', getNewsList)
export default Mock