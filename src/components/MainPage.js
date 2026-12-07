import Card from 'react-bootstrap/Card';

function MainPage()  {

    const cardStyle = {
        marginTop: "1rem",
        width: "100%",
        maxWidth: "1000px"
    };

    return (
        <div id="wellcome">
            <div>
                <div className="p-0">
                    <div className="p-2">
                        <Card className="bg-dark text-white" style={cardStyle}>
                            <Card.Body>
                                <Card.Title>Wellcome to MovieFinder</Card.Title>
                                <Card.Text>
                                    This is a showcase application that helps users find information about movies, series and video games.
                                </Card.Text>
                            </Card.Body>
                         </Card>
                        <Card border="info" className="bg-dark text-white" style={cardStyle}>
                            <Card.Body>
                            <Card.Title>Read this before use!</Card.Title>
                            <Card.Text>
                                As you browsing the app, you may notice that some results display shortages such as images and information. 
                                In addition, some title posters can not be retrieved from the server. 
                                API is still under development and thus it is possible to encounter such issues. <b>Have fun using the app!</b>     
                            </Card.Text>
                            </Card.Body>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
        
        );
}
export default MainPage