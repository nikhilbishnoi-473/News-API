import React, { Component } from "react";
import NewItem from "./NewItem";


export class News extends Component {
  constructor() {
    super();
    this.state = {
      articles: [],
      loading: false,
      page: 1,
        totalArticles: 0,
    };
  }
  async componentDidMount() {
    let url =
      `https://newsapi.org/v2/everything?q=apple&from=2025-10-01&to=2025-10-01&sortBy=popularity&apiKey=e0e384530e3144da855e4bbd529675ab&page=1&pageSize=${this.props.pageSize}`;
    this.setState({loading: true});
    let data = await fetch(url);
    let passData = await data.json();
    console.log(passData);
    this.setState({ articles: passData.articles, totalArticles: passData.totalResults  ,
       loading: false,
    });
  }
  handlePreBtn = async () => {
    this.setState({loading: true});
    let url = `https://newsapi.org/v2/everything?q=apple&from=2025-10-01&to=2025-10-01&sortBy=popularity&apiKey=e0e384530e3144da855e4bbd529675ab&page=${this.state.page-1}&pageSize=${this.props.pageSize}`;
    let data = await fetch(url);
    let passData = await data.json();
    console.log(passData);
    this.setState({
      page: this.state.page - 1,
      articles: passData.articles,
      loading: false,
    });
  };
  handleNextBtn = async () => {
    if (!this.state.page + 1> Math.ceil(this.state.totalResults/this.props.pageSize)){
    this.setState({loading: true});
      let url = `https://newsapi.org/v2/everything?q=apple&from=2025-10-01&to=2025-10-01&sortBy=popularity&apiKey=e0e384530e3144da855e4bbd529675ab&page=${
        this.state.page + 1}&pageSize=${this.props.pageSize}`;
      let data = await fetch(url);
      let passData = await data.json();
      console.log(passData);
      this.setState({
        page: this.state.page + 1,
        articles: passData.articles,
        loading: false,
      });
    }
  };
  render() {
    return (
    <div className=" bg-danger">
        <div className=" container py-4">
        <h1 className=" text-center text-white">NewMnkey - Top HeadLines</h1>
       {this.state.loading&&  <div className="d-flex justify-content-center">
          <div className="loader"></div>
       </div>}
        <div className="row mt-4">
          {this.state.articles.map((element) => {
            return (
              <div className="col-md-4 mt-3" key={element.url}>
                <NewItem
                  title={element.title ? element.title : ""}
                  description={element.description ? element.description : ""}
                  imageUrl={
                    element.urlToImage
                      ? element.urlToImage
                      : "https://a4.espncdn.com/combiner/i?img=%2Fi%2Fcricket%2Fcricinfo%2F1099495_800x450.jpg"
                  }
                  newsUrl={element.url}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-5 container d-flex justify-content-between">
          <button
            disabled={this.state.page <= 1}
            onClick={this.handlePreBtn}
            type="button"
            className="btn btn-dark"
          >
            &larr; Previous
          </button>
          <button disabled={this.state.page + 1 > Math.ceil(this.state.totalResults / this.props.pageSize)}
            onClick={this.handleNextBtn}
            type="button"
            className="btn btn-dark"
          >
            Next &rarr;
          </button>
        </div>
      </div>
    </div>

    );
  }
}

export default News;
