/*
*
* Contact JS
* @ThemeEaster
*/
$(function() {
    // Get the form.
    var form = $('#ajax_contact');

    // Get the messages div.
    var formMessages = $('#form-messages');

	if (!formMessages.length && form.length) {
		formMessages = $('<div id="form-messages" class="alert mt-3" role="alert"></div>');
		form.before(formMessages);
	}

    // Set up an event listener for the contact form.
	$(form).submit(function(event) {
		// Stop the browser from submitting the form.
		event.preventDefault();

		// Serialize the form data.
		var formData = $(form).serialize();
		// Submit the form using AJAX.
		$.ajax({
			type: 'POST',
			url: $(form).attr('action'),
			data: formData
		})
		.done(function(response) {
			// Make sure that the formMessages div has the 'success' class.
			$(formMessages).removeClass('alert-danger');
			$(formMessages).addClass('alert-success');

			// Set the message text.
			$(formMessages).text(response);

			// Clear the form.
			$('#fullname').val('');
			$('#email').val('');
			$('#subject').val('');
			$('#message').val('');
			$('#contact-privacy').prop('checked', false);
		})
		.fail(function(data) {
			// Make sure that the formMessages div has the 'error' class.
			$(formMessages).removeClass('alert-success');
			$(formMessages).addClass('alert-danger');

			// Set the message text.
			if (data.responseText !== '') {
				$(formMessages).text(data.responseText);
			} else {
				$(formMessages).text('No se pudo enviar el mensaje. Inténtelo nuevamente.');
			}
		});

	});

	$('.ajax-subscribe-form').submit(function(event) {
		event.preventDefault();

		var subscribeForm = $(this);
		var subscribeMessages = subscribeForm.next('.subscribe-messages');

		if (!subscribeMessages.length) {
			subscribeMessages = $('<div class="subscribe-messages alert mt-3" role="alert"></div>');
			subscribeForm.after(subscribeMessages);
		}

		$.ajax({
			type: 'POST',
			url: subscribeForm.attr('action'),
			data: subscribeForm.serialize()
		})
		.done(function(response) {
			subscribeMessages.removeClass('alert-danger').addClass('alert-success').text(response);
			subscribeForm.find('input[type=\"email\"]').val('');
			$('#footer-terms').prop('checked', false);
		})
		.fail(function(data) {
			subscribeMessages.removeClass('alert-success').addClass('alert-danger');

			if (data.responseText !== '') {
				subscribeMessages.text(data.responseText);
			} else {
				subscribeMessages.text('No se pudo enviar la suscripción. Inténtelo nuevamente.');
			}
		});
	});

});
