var announcements_bg = new Array("/static/image/announcement_splash_showman.jpg",
									"/static/image/announcement_splash_buffy.jpg",
									"/static/image/announcement_splash_bobs_burgers_pop.jpg");

var popupStatus = 0;

//GLOBAL VARIABLES
var HTTP_METHOD_GET = "POST";
var HTTP_RESULT_TYPE_XML = "xml";
var PAGE_CONTAINER_CLASS = ".container";
var SIZZLE_REEL_PLAYER_CLASS = ".sizzleReelPlayer";
var VIDEO_PLAYER_ID = "#videoPlayer";
var VIDEO_PLAYER_CONTAINER_ID = "#videoPlayerContainer";
var VIDEO_PLAYER_URL = getBaseURL() + "/mediacomponent.jsf";
var LOGIN_URL = getBaseURL() + "/index.jsf";
//MORE ITEMS POPUP
var SHOW_MORE_MEDIA_ITEM_COMPONENT_ID_QUALIFIER = "showMoreMediaItem";

function login_logout() {
	if ($(this).text() === "Login") {
		/* verify username & password & log in */
		$(this).text("Logout");
	} else {
		/* log out */
		$(this).text("Login");
	}
}

function switchAnnouncement(currentAnnouncement) {
	// change background image
	$(".splash").fadeOut(function(){
		$(".splash img").attr("src", announcements_bg[currentAnnouncement]);
		$(".splash").fadeIn(1000);
	});
	// change thumbnail borders
	$("div[id^='announcementContainer']").css("border", "1px solid #ffffff");
	$("#announcementContainer"+currentAnnouncement).css("border", "1px solid #666666");
}

function AddPopupAppMenu() {
	$(".apps_button").click(function() {
		//$(this).css({"background-color": "#ffffff"});
		if ($("#popup_app_menu").length == 0) {
			$("body").append("<div id='popup_app_menu' style='display:none'></div>").append("<div id='popup_bg'></div>");
			$.get("/appmenu.jsf").success(function(re) {
				$("#popup_app_menu").html(re);
				$("#popup_app_menu").css({"width": $("#popup_app_menu #div_content").width()});
				OpenPopupAppMenu();
			});
		} else {
			OpenPopupAppMenu();
		}

		if ($("#popup_bg").length) {
			$("#popup_bg").click(ClosePopupAppMenu);
			$(document).keypress(function(e) {
				if (e.keyCode === 27) {
					ClosePopupAppMenu();
				}
			});
		}
	});
}

function OpenPopupAppMenu() {
	if (popupStatus === 0) {
		$popup = $("#popup_app_menu");
		$bg = $("#popup_bg");

		var popupWidth = $popup.width();
		var windowWidth = document.documentElement.clientWidth;

		$popup.css({"position": "absolute", "top": 80, "z-index": "2"});
		//$bg.css({"background-color": "#000000", "opacity": "0.7", "position": "fixed", "top": "0", "left": "0", "width": "100%","height": getDocHeight(), "z-index": "1", "display": "none"});
                $bg.css({"position": "fixed", "top": "0", "left": "0", "width": "100%","height": getDocHeight(), "z-index": "1", "display": "none"});
		$popup.slideDown("fast");
		$bg.fadeIn("fast");
		popupStatus = 1;
	}
}

function ClosePopupAppMenu(){
	if (popupStatus === 1) {
		$("#popup_app_menu").slideUp("fast");
		$("#popup_bg").fadeOut("fast");
		$(".apps_button").css({"background-color": "transparent"});
		popupStatus = 0;
	}
}

function getDocHeight() {
    var D = document;
    return Math.max(
        Math.max(D.body.scrollHeight, D.documentElement.scrollHeight),
        Math.max(D.body.offsetHeight, D.documentElement.offsetHeight),
        Math.max(D.body.clientHeight, D.documentElement.clientHeight)
    );
}

function openVideoPlayer(){

	$(SIZZLE_REEL_PLAYER_CLASS).dialog({dialogClass:'sizzleReelDialog'});
	$(SIZZLE_REEL_PLAYER_CLASS).show();
	$(".container").fadeTo("slow", .25);
}

function hideVideoPlayer(){
	$(SIZZLE_REEL_PLAYER_CLASS).dialog('close');
	$(SIZZLE_REEL_PLAYER_CLASS).hide();
	$(".container").fadeTo("slow", 1);
	stopVideoPlayer();
}

function stopVideoPlayer() {
	if($(VIDEO_PLAYER_ID).get(0).tagName == "OBJECT")
		swfobject.removeSWF("videoPlayer");
	else
		$(VIDEO_PLAYER_ID)[0].pause();
}

/********* AJAX VIDEO IMPLEMENTATION **************
 ********* AUTO PLAYBACK ON DESKTOP ***************

function playVideoAfterDelay(delayInMilliSeconds){
	setTimeout(playVideo,delayInMilliSeconds);
}

function playVideo(file) {
	if($(VIDEO_PLAYER_ID).get(0).tagName == "OBJECT") {
		$(VIDEO_PLAYER_ID)[0].sendEvent('PLAY');
	}
	else{
		$(VIDEO_PLAYER_ID).src = "http://fcpmediaqa.foxinc.com/" + file  + ".ssm/" + file  + ".m3u8";
	}
}

function playAjaxVideo(filename) {
	ajaxCall(HTTP_METHOD_GET,
				HTTP_RESULT_TYPE_XML,
				VIDEO_PLAYER_URL,
				{'fileName' : filename}, changeVideo);
}

*******************************************************
*/

function ajaxCall(callType, dataType, url,parameters, returnMethod){
	$.ajax({
		type: callType,
		url: url,
		data: parameters ,
		dataType: dataType,
		success: returnMethod,
		error: errorHandler
	});
}

function errorHandler(xhr, reason, exception)
{
	//alert("reason: " + reason + "\n xhr: " + xhr.status + " exception: " + exception);
}

function getBaseURL(){
	return window.location.protocol + "//" + window.location.hostname + (window.location.port ? ":" + window.location.port : '');
}

function showMoreMediaItemComponentPopup(id){
	hideMoreMediaItemComponentPopup();
	$("#" + SHOW_MORE_MEDIA_ITEM_COMPONENT_ID_QUALIFIER + id).show();
}

function hideMoreMediaItemComponentPopup(){
	$("div[id^=" + SHOW_MORE_MEDIA_ITEM_COMPONENT_ID_QUALIFIER + "]").hide();
}

/* PAGINATION */

$(document).ready(function() {
	// GENERAL SIZZLE REEL POP-UPS
	$(SIZZLE_REEL_PLAYER_CLASS).hide();

	// app menu button
	AddPopupAppMenu();

	var previousPage = 1;
	var currentPage = 1;
	$(".pagination p:nth-child(" + currentPage + ")").css({"background-image": "url('../static/image/blue_btn_bg.jpg')"});
	$(".pagination p").each(function() {
		$(this).click(function() {


			previousPage = currentPage;
			currentPage = $(".pagination p").index(this) + 1;
			$(".pagination p:nth-child(" + previousPage + ")").css({"background-image": "url('../static/image/grey_btn_bg.jpg')    "});
			$(".pagination p:nth-child(" + currentPage + ")").css({"background-image": "url('../static/image/blue_btn_bg.jpg')"});

		});
	});
});

function showTimeOutWarning(){
	if(confirm('For security purposes, inactive sessions are timed out after twenty minutes, please click OK to stay logged in.')){
		document.location.href = document.location.href;
	}
	else{
		document.location.href = LOGIN_URL;
	}
}

function invokeFunctionOnReturn(event, fn) {
    if (event.keyCode == 13) {
		event.preventDefault ? event.preventDefault() : event.returnValue = false;
    	window[fn]();
    }
}