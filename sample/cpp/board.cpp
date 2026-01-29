class Base{
public:
    int l, w;
    int centerx, centery;
    int windowLength = 720, windowWidth = 1080;
    Base(int windowLength, int windowWidth){
        this->centerx = windowLength/2;
        this->centery = windowWidth/2;
        this->l = windowLength;
        this->w = windowWidth;
    }

};

class Circle{
public:
    float radius;
    float centerx, centery;

    Circle(float centerx, float centery, float radius){
        this->radius = radius;
        this->centerx = centerx;
        this->centery = centery;
    }
};


class Board{
public:
    
    Base * currentBase;
    Circle * currentCircle;
    Board(){
        currentBase = new Base(1080, 720);
        currentCircle = new Circle(50, 60, 30);
    }
    bool drag(float newX, float newY){
        currentCircle = new Circle(newX, newY, 30);
        return true;
    }
};